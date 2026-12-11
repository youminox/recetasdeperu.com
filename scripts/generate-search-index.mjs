/**
 * Generate a lightweight search index JSON for the SearchBar component
 * AND a Google Image Sitemap (public/image-sitemap.xml) excluding /top/ duplicates.
 *
 * Run: node scripts/generate-search-index.mjs
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const contentDir = path.join(__dirname, '..', 'content');
const publicDir = path.join(__dirname, '..', 'public');

const indexPath = path.join(contentDir, 'index.json');

if (!fs.existsSync(indexPath)) {
  console.error('❌ content/index.json not found. Run the migration first.');
  process.exit(1);
}

const posts = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
const indexablePosts = posts.filter(
  (post) => post.category !== 'top' && !post.slug.includes('-creada-por-')
);

// 1. Lightweight search index (excludes /top/ duplicates)
const searchIndex = indexablePosts.map((post) => ({
  slug: post.slug,
  title: post.title,
  category: post.category,
  categoryName: post.categoryName,
}));

const outputPath = path.join(publicDir, 'search-index.json');
fs.writeFileSync(outputPath, JSON.stringify(searchIndex));

const sizeKB = (Buffer.byteLength(JSON.stringify(searchIndex)) / 1024).toFixed(1);
console.log(`✅ Search index generated: ${outputPath}`);
console.log(`   ${searchIndex.length} indexable posts, ${sizeKB} KB`);

// 2. Google Image Sitemap (public/image-sitemap.xml)
function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const baseUrl = 'https://recetasdeperu.com';
const imageEntries = [];

for (const post of indexablePosts) {
  if (!post.featuredImage) continue;
  const pageUrl = `${baseUrl}/${post.category}/${post.slug}/`;
  const imgUrl = post.featuredImage.startsWith('/')
    ? `${baseUrl}${post.featuredImage}`
    : post.featuredImage;
  imageEntries.push(
    `  <url>\n    <loc>${escapeXml(pageUrl)}</loc>\n    <image:image>\n      <image:loc>${escapeXml(imgUrl)}</image:loc>\n      <image:title>${escapeXml(post.title)}</image:title>\n    </image:image>\n  </url>`
  );
}

const imageSitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${imageEntries.join('\n')}
</urlset>
`;

const imageSitemapPath = path.join(publicDir, 'image-sitemap.xml');
fs.writeFileSync(imageSitemapPath, imageSitemapXml, 'utf8');
console.log(`✅ Image sitemap generated: ${imageSitemapPath} (${imageEntries.length} URLs)`);
