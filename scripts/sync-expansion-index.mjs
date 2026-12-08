import fs from 'fs';
import path from 'path';

const root = process.cwd();
const planPath = path.join(root, 'data', 'expansion-200-plan.json');
const indexPath = path.join(root, 'content', 'index.json');
const catsPath = path.join(root, 'content', 'categories.json');
const postsDir = path.join(root, 'content', 'posts');
const imgsDir = path.join(root, 'public', 'images', 'posts');

const plan = JSON.parse(fs.readFileSync(planPath, 'utf8'));
const existingIndex = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
const existingCats = JSON.parse(fs.readFileSync(catsPath, 'utf8'));

const NEW_CATEGORY_NAMES = {
  'equipamiento-y-guias-de-compra': 'Equipamiento y Guías de Compra',
  'emprendimiento-y-negocio-gastronomico': 'Emprendimiento y Negocio Gastronómico',
  'cafe-cacao-y-chocolateria-peruana': 'Café, Cacao y Chocolatería Peruana',
  'maridaje-vinos-y-cervezas-peruanas': 'Maridaje, Vinos y Cervezas Peruanas',
  'alimentacion-infantil-blw-y-maternidad': 'Alimentación Infantil, BLW y Maternidad',
  'fermentados-encurtidos-y-despensa-artesanal': 'Fermentados, Encurtidos y Despensa',
};

// 1. Sync content/index.json idempotently by slug
const bySlug = new Map(existingIndex.map((item) => [item.slug, item]));

let added = 0;
let updated = 0;

for (const art of plan.articles) {
  const postFile = path.join(postsDir, `${art.slug}.json`);
  if (!fs.existsSync(postFile)) {
    throw new Error(`Missing post JSON: ${postFile}`);
  }
  const post = JSON.parse(fs.readFileSync(postFile, 'utf8'));

  const indexEntry = {
    slug: post.slug,
    title: post.title,
    category: post.category,
    categoryName: post.categoryName,
    date: post.date,
    excerpt: post.excerpt,
    featuredImage: post.featuredImage,
    isGenerated2026: true,
  };

  if (bySlug.has(post.slug)) {
    bySlug.set(post.slug, indexEntry);
    updated++;
  } else {
    bySlug.set(post.slug, indexEntry);
    added++;
  }
}

const mergedIndex = Array.from(bySlug.values());
fs.writeFileSync(indexPath, JSON.stringify(mergedIndex, null, 2), 'utf8');

// 2. Sync content/categories.json with exact counts from mergedIndex
const catCounts = {};
for (const p of mergedIndex) {
  catCounts[p.category] = (catCounts[p.category] || 0) + 1;
}

const catMap = new Map(existingCats.map((c) => [c.slug, { ...c }]));
for (const [slug, name] of Object.entries(NEW_CATEGORY_NAMES)) {
  if (!catMap.has(slug)) {
    catMap.set(slug, { slug, name, count: 0 });
  }
}

for (const [slug, catObj] of catMap.entries()) {
  catObj.count = catCounts[slug] || 0;
}

const mergedCats = Array.from(catMap.values());
fs.writeFileSync(catsPath, JSON.stringify(mergedCats, null, 2), 'utf8');

// 3. Build data/used-image-prompts.json & mark plan articles as published
const usedPrompts = [];
let maxKB = 0;
let totalKB = 0;
let missingImgs = 0;
let oversizedImgs = 0;

for (const art of plan.articles) {
  const imgPath = path.join(imgsDir, `${art.slug}.webp`);
  let sizeKB = 0;
  if (!fs.existsSync(imgPath)) {
    missingImgs++;
  } else {
    const bytes = fs.statSync(imgPath).size;
    sizeKB = Number((bytes / 1024).toFixed(1));
    totalKB += sizeKB;
    if (sizeKB > maxKB) maxKB = sizeKB;
    if (bytes > 102400) oversizedImgs++;
  }

  usedPrompts.push({
    id: art.id,
    slug: art.slug,
    cluster: art.cluster,
    prompt: art.uniqueVisualBrief,
    imagePath: `/images/posts/${art.slug}.webp`,
    sizeKB,
  });

  art.status = 'published';
}

plan.meta.mode = 'PUBLISHED';
const headerObj = { meta: plan.meta, executionSpec: plan.executionSpec };
const headerJson = JSON.stringify(headerObj, null, 2);
const withoutClosing = headerJson.slice(0, headerJson.lastIndexOf('}'));
const articleLines = plan.articles.map((a, i) => {
  const comma = i < plan.articles.length - 1 ? ',' : '';
  return '    ' + JSON.stringify(a) + comma;
});
fs.writeFileSync(
  planPath,
  `${withoutClosing.trimEnd()},\n  "articles": [\n${articleLines.join('\n')}\n  ]\n}\n`,
  'utf8'
);

fs.writeFileSync(
  path.join(root, 'data', 'used-image-prompts.json'),
  JSON.stringify(usedPrompts, null, 2),
  'utf8'
);

const avgKB = (totalKB / (plan.articles.length - missingImgs || 1)).toFixed(1);
console.log(`✅ Index synced: ${mergedIndex.length} total posts (+${added} added, ${updated} updated)`);
console.log(`✅ Categories synced: ${mergedCats.length} categories`);
console.log(`✅ Images checked: ${plan.articles.length - missingImgs}/200 present, avg ${avgKB} KB, max ${maxKB} KB, oversized (>100KB): ${oversizedImgs}`);
if (missingImgs > 0 || oversizedImgs > 0) {
  process.exit(1);
}
