import fs from 'fs';
import path from 'path';

const STOPWORDS = new Set([
  'de', 'la', 'el', 'en', 'y', 'a', 'los', 'las', 'un', 'una', 'unos', 'unas',
  'con', 'para', 'por', 'del', 'al', 'que', 'se', 'su', 'sus', 'como', 'mas',
  'o', 'u', 'sin', 'sobre', 'entre', 'hasta', 'desde', 'vs', 'guia', 'paso',
  'peru', 'peruano', 'peruana', 'peruanos', 'peruanas', 'casa', 'casero', 'casera',
  'hacer', 'receta', 'recetas', 'mejor', 'mejores', 'cual', 'elegir', 'usar'
]);

function normalizeTokens(str) {
  return (str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOPWORDS.has(t));
}

function jaccard(tokensA, tokensB) {
  if (!tokensA.length || !tokensB.length) return 0;
  const setA = new Set(tokensA);
  const setB = new Set(tokensB);
  let inter = 0;
  for (const t of setA) if (setB.has(t)) inter++;
  const union = setA.size + setB.size - inter;
  return union === 0 ? 0 : inter / union;
}

const planPath = path.join(process.cwd(), 'data', 'expansion-200-plan.json');
const indexPath = path.join(process.cwd(), 'content', 'index.json');
const amazonPath = path.join(process.cwd(), 'lib', 'amazon.ts');

const planRaw = fs.readFileSync(planPath, 'utf8');
const plan = JSON.parse(planRaw);
const existing = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
const amazonSrc = fs.readFileSync(amazonPath, 'utf8');

const validAmazonIds = new Set(
  [...amazonSrc.matchAll(/\bid:\s*"([^"]+)"/g)].map((m) => m[1])
);
const existingSlugSet = new Set(existing.map((p) => p.slug));

const existingRecords = existing.map((p) => ({
  slug: p.slug,
  title: p.title,
  slugTokens: normalizeTokens(p.slug),
  titleTokens: normalizeTokens(p.title),
}));

const errors = [];
const warnings = [];

// 1. Count & structure checks
if (!Array.isArray(plan.articles) || plan.articles.length !== 200) {
  errors.push(`Expected 200 articles, found ${plan.articles?.length}`);
}

// Check 1-line-per-object formatting inside articles array
const articlesSectionMatch = planRaw.match(/"articles"\s*:\s*\[([\s\S]*)\]\s*\}\s*$/);
if (!articlesSectionMatch) {
  errors.push('Could not locate "articles" array in JSON file');
} else {
  const lines = articlesSectionMatch[1]
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
  if (lines.length !== 200) {
    errors.push(`Expected 200 single-line objects in "articles", found ${lines.length} lines`);
  }
}

const requiredFields = [
  'id',
  'type',
  'cluster',
  'isNewCluster',
  'slug',
  'primaryKeyword',
  'searchIntentSummary',
  'title',
  'linksToExistingSlugs',
  'amazonProductFocus',
  'uniqueVisualBrief',
  'status',
];

const seenSlugs = new Set();
const seenVisuals = new Set();
const seenKeywords = new Set();
const clusterCounts = {};
let infoCount = 0;
let transCount = 0;

const newRecords = [];

for (const art of plan.articles) {
  for (const f of requiredFields) {
    if (art[f] === undefined) {
      errors.push(`${art.id}: missing field ${f}`);
    }
  }
  if (art.status !== 'planned') errors.push(`${art.id}: status must be "planned"`);
  if (art.type === 'informational') infoCount++;
  else if (art.type === 'transactional') transCount++;
  else errors.push(`${art.id}: invalid type ${art.type}`);

  clusterCounts[art.cluster] = (clusterCounts[art.cluster] || 0) + 1;

  if (seenSlugs.has(art.slug)) errors.push(`${art.id}: duplicate internal slug ${art.slug}`);
  seenSlugs.add(art.slug);

  if (existingSlugSet.has(art.slug)) errors.push(`${art.id}: exact slug collision with existing ${art.slug}`);

  if (seenKeywords.has(art.primaryKeyword.toLowerCase())) {
    errors.push(`${art.id}: duplicate primaryKeyword ${art.primaryKeyword}`);
  }
  seenKeywords.add(art.primaryKeyword.toLowerCase());

  if (seenVisuals.has(art.uniqueVisualBrief.toLowerCase())) {
    errors.push(`${art.id}: duplicate uniqueVisualBrief`);
  }
  seenVisuals.add(art.uniqueVisualBrief.toLowerCase());

  if (!Array.isArray(art.linksToExistingSlugs) || art.linksToExistingSlugs.length < 2) {
    errors.push(`${art.id}: linksToExistingSlugs must have at least 2 existing slugs`);
  } else {
    for (const s of art.linksToExistingSlugs) {
      if (!existingSlugSet.has(s)) {
        errors.push(`${art.id}: linksToExistingSlugs contains non-existent slug "${s}"`);
      }
    }
  }

  if (art.amazonProductFocus !== null && !validAmazonIds.has(art.amazonProductFocus)) {
    errors.push(`${art.id}: invalid amazonProductFocus "${art.amazonProductFocus}"`);
  }

  const slugTokens = normalizeTokens(art.slug);
  const kwTokens = normalizeTokens(art.primaryKeyword);
  const titleTokens = normalizeTokens(art.title);

  // Check against all 3,978 existing posts
  for (const ex of existingRecords) {
    const simSlug = jaccard(slugTokens, ex.slugTokens);
    const simKwTitle = jaccard(kwTokens, ex.titleTokens);
    const simTitle = jaccard(titleTokens, ex.titleTokens);
    const maxSim = Math.max(simSlug, simKwTitle, simTitle);
    if (maxSim >= 0.55) {
      errors.push(
        `EXISTING OVERLAP (${maxSim.toFixed(2)}): ${art.id} (${art.slug}) <-> ${ex.slug}`
      );
    }
  }

  newRecords.push({ art, slugTokens, kwTokens, titleTokens });
}

// Check pairwise among the 200 new articles
for (let i = 0; i < newRecords.length; i++) {
  for (let j = i + 1; j < newRecords.length; j++) {
    const a = newRecords[i];
    const b = newRecords[j];
    const simSlug = jaccard(a.slugTokens, b.slugTokens);
    const simKw = jaccard(a.kwTokens, b.kwTokens);
    const simTitle = jaccard(a.titleTokens, b.titleTokens);
    const maxSim = Math.max(simSlug, simKw, simTitle);
    if (maxSim >= 0.50) {
      errors.push(
        `INTERNAL OVERLAP (${maxSim.toFixed(2)}): ${a.art.id} (${a.art.slug}) <-> ${b.art.id} (${b.art.slug})`
      );
    }
  }
}

console.log('=== VALIDATION SUMMARY ===');
console.log(`Total existing articles checked: ${existing.length}`);
console.log(`Total planned articles: ${plan.articles.length}`);
console.log(`Funnel split: ${infoCount} informational (${((infoCount / 200) * 100).toFixed(1)}%), ${transCount} transactional (${((transCount / 200) * 100).toFixed(1)}%)`);
console.log('Cluster counts:', clusterCounts);
console.log(`Errors: ${errors.length}`);
if (errors.length > 0) {
  console.log('\nFirst 30 errors:');
  errors.slice(0, 30).forEach((e) => console.log(' -', e));
  process.exit(1);
}
console.log('ALL CHECKS PASSED: 0% cannibalization, 100% valid links & Amazon IDs.');
