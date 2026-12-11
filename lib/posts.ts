import fs from 'fs';
import path from 'path';
import { SLUG_TO_FILE_MAP } from './seo-aliases';
import { applySeoEnhancements, normalizeCategoryName } from './seo';

export type ArticleLayoutVariant =
  | 'geo-lima-huarique'
  | 'geo-provincia-tradicion'
  | 'geo-peruano-exterior'
  | 'ficha-comanda-chef'
  | 'cronograma-fuego'
  | 'calculadora-presupuesto'
  | 'laboratorio-nutricional'
  | 'duelo-insumos-rescate';

export type DomSkeletonVariant =
  | 'direct-answer-diagnostic'
  | 'story-and-masterclass'
  | 'comparison-matrix-first'
  | 'market-to-table-planner'
  | 'local-directory-guide'
  | 'encyclopedic-glossary';

export type SchemaTypeVariant =
  | 'Recipe'
  | 'HowTo'
  | 'ItemList'
  | 'BlogPosting';

export interface GeoCulinaryInfo {
  locationName: string;
  regionLabel: string;
  marketsNote: string;
  emblemDish: string;
  priceRange: string;
  climateTip: string;
}

export interface WorldDiasporaInfo {
  locationName: string;
  flag: string;
  supermarkets: string;
  localSubstitute: string;
  cutEquivalent: string;
  currency: string;
}

export interface ChefCommandMeta {
  prepTime: string;
  cookTime: string;
  servings: string;
  difficulty: string;
  keyTool: string;
  tempNote: string;
}

export interface TimelineStage {
  phase: string;
  title: string;
  pct: string;
  detail: string;
}

export interface BudgetPlannerInfo {
  totalBudgetSoles: string;
  costPerPortion: string;
  servings: string;
  bestSeason: string;
  taperLife: string;
  savingsNote: string;
}

export interface NutritionLabInfo {
  ironMg: string;
  proteinG: string;
  caloriesKcal: string;
  glycemicIndex: string;
  targetGroup: string;
  minsaNote: string;
}

export interface CulinaryComparisonInfo {
  optionA: {
    name: string;
    badge: string;
    score: string;
    points: string[];
  };
  optionB: {
    name: string;
    badge: string;
    score: string;
    points: string[];
  };
  verdict: string;
}

export interface RecipeSchemaPayload {
  prepTimeISO: string;
  cookTimeISO: string;
  totalTimeISO: string;
  recipeYield: string;
  calories: string;
  ingredients: string[];
  instructions: { name: string; text: string }[];
}

export interface Post {
  slug: string;
  title: string;
  seoTitle?: string;
  metaDescription?: string;
  ctaRecipe?: {
    title: string;
    href: string;
    buttonLabel: string;
  };
  category: string;
  categoryName: string;
  date: string;
  updatedAt?: string;
  readTime?: string;
  excerpt: string;
  featuredImage: string;
  secondaryImage?: string;
  content?: string;
  isGenerated2026?: boolean;
  layoutVariant?: ArticleLayoutVariant;
  domSkeleton?: DomSkeletonVariant;
  schemaType?: SchemaTypeVariant;
  badgeLabel?: string;
  focusKeyword?: string;
  keywords?: string[];
  keyTakeaways?: string[];
  toc?: { id: string; label: string }[];
  faqs?: { question: string; answer: string }[];
  geoInfo?: GeoCulinaryInfo;
  worldInfo?: WorldDiasporaInfo;
  chefMeta?: ChefCommandMeta;
  timelineSteps?: TimelineStage[];
  budgetInfo?: BudgetPlannerInfo;
  nutritionInfo?: NutritionLabInfo;
  comparisonInfo?: CulinaryComparisonInfo;
  recipeSchemaData?: RecipeSchemaPayload;
  fuxion?: FuxionArticleMeta;
}

export interface FuxionProduct {
  slug: string;
  sku: string;
  cleanName: string;
  categoryName: string;
  badge: string;
  price: number;
  formattedPrice: string;
  pack: string;
  points: number;
  perStickFormatted: string;
  inStock: boolean;
  shopUrl: string;
  image: string;
  description: string;
  benefits: string[];
  preparation: string;
}

export interface FuxionArticleMeta {
  format: 'receta' | 'plato' | 'menu' | 'duelo' | 'temporada' | 'pilar';
  primaryProduct: string;
  secondaryProduct?: string;
  cardNotePrimary?: string;
  cardNoteSecondary?: string;
  costSoles?: string;
}

let fuxionProductsCache: FuxionProduct[] | null = null;

export function getFuxionProducts(): FuxionProduct[] {
  if (fuxionProductsCache) return fuxionProductsCache;
  const filePath = path.join(process.cwd(), 'content', 'fuxion-products.json');
  fuxionProductsCache = fs.existsSync(filePath)
    ? JSON.parse(fs.readFileSync(filePath, 'utf8'))
    : [];
  return fuxionProductsCache as FuxionProduct[];
}

export function getFuxionProduct(slug?: string): FuxionProduct | null {
  if (!slug) return null;
  return getFuxionProducts().find((p) => p.slug === slug) || null;
}

export interface Category {
  slug: string;
  name: string;
  count: number;
  description?: string;
}

const contentDir = path.join(process.cwd(), 'content');

let allPostsCache: Post[] | null = null;
let categoriesCache: Category[] | null = null;

export function getAllPosts(): Post[] {
  if (allPostsCache) return allPostsCache;
  const filePath = path.join(contentDir, 'index.json');
  if (fs.existsSync(filePath)) {
    const fileContents = fs.readFileSync(filePath, 'utf8');
    allPostsCache = JSON.parse(fileContents);
    return allPostsCache as Post[];
  }
  return [];
}

export function getPostBySlug(slug: string): Post | null {
  const fileSlug = SLUG_TO_FILE_MAP[slug] || slug;
  const filePath = path.join(contentDir, 'posts', `${fileSlug}.json`);
  if (fs.existsSync(filePath)) {
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(fileContents) as Post;
    parsed.slug = slug;
    parsed.categoryName = normalizeCategoryName(parsed.category, parsed.categoryName);
    return applySeoEnhancements(parsed);
  }
  return null;
}

export function getPostsByCategory(category: string): Post[] {
  const allPosts = getAllPosts();
  return allPosts.filter(post => post.category === category);
}

export function getCategories(): Category[] {
  if (categoriesCache) return categoriesCache;
  const filePath = path.join(contentDir, 'categories.json');
  if (fs.existsSync(filePath)) {
    const fileContents = fs.readFileSync(filePath, 'utf8');
    categoriesCache = JSON.parse(fileContents);
    return categoriesCache as Category[];
  }
  return [];
}

const STOPWORDS = new Set([
  'para', 'como', 'hacer', 'receta', 'peruana', 'peruano', 'peru', 'casa',
  'paso', 'guia', 'completa', 'con', 'sin', 'por', 'del', 'las', 'los', 'una',
  'unos', 'unas', 'que', 'mas', 'mejor', 'mejores', 'tradicional', 'casera',
  'casero', 'facil', 'rapida', 'rapido', 'cuanto', 'dura', 'guardar', 'refrigeradora',
]);

const CORE_RECIPE_CATEGORIES = new Set([
  'platos',
  'salsas',
  'bebidas',
  'postres',
  'arroz',
  'panaderia-regional-y-dulces-de-convento',
  'rescate-culinario-y-tecnicas',
]);

export function getRelatedPosts(category: string, currentSlug: string, limit: number = 4): Post[] {
  const allNonTop = getAllPosts().filter(
    (post) => post.category !== 'top' && post.slug !== currentSlug
  );
  if (allNonTop.length <= limit) return allNonTop;

  const tokens = currentSlug
    .toLowerCase()
    .split('-')
    .filter((t) => t.length > 3 && !STOPWORDS.has(t));

  if (tokens.length > 0) {
    const scored: { post: Post; score: number }[] = [];
    for (const post of allNonTop) {
      let score = 0;
      const hay = `${post.slug} ${post.title}`.toLowerCase();
      for (const tok of tokens) {
        if (hay.includes(tok)) score += 30;
      }
      if (score > 0) {
        if (CORE_RECIPE_CATEGORIES.has(post.category)) score += 8;
        if (post.category === category) score += 5;
        scored.push({ post, score });
      }
    }
    if (scored.length >= limit) {
      scored.sort((a, b) => b.score - a.score);
      return scored.slice(0, limit).map((s) => s.post);
    }
  }

  const categoryPosts = allNonTop.filter((post) => post.category === category);
  const pool = categoryPosts.length >= limit ? categoryPosts : allNonTop;

  let hash = 0;
  for (let i = 0; i < currentSlug.length; i++) {
    hash = (hash * 31 + currentSlug.charCodeAt(i)) >>> 0;
  }
  const start = hash % pool.length;
  const picked: Post[] = [];
  for (let i = 0; i < pool.length && picked.length < limit; i++) {
    picked.push(pool[(start + i * 3) % pool.length]);
  }
  return picked;
}
