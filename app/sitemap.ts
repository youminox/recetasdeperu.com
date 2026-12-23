import { MetadataRoute } from 'next';
import fs from 'fs';
import path from 'path';
import { isNoIndexPost } from '@/lib/seo';

function safeDate(raw?: string, fallback = '2026-12-10'): Date {
  const d = raw ? new Date(raw) : new Date(fallback);
  return Number.isNaN(d.getTime()) ? new Date(fallback) : d;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://recetasdeperu.com';

  const indexPath = path.join(process.cwd(), 'content', 'index.json');
  let posts: any[] = [];
  if (fs.existsSync(indexPath)) {
    posts = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
  }

  const categoriesPath = path.join(process.cwd(), 'content', 'categories.json');
  let categories: any[] = [];
  if (fs.existsSync(categoriesPath)) {
    categories = JSON.parse(fs.readFileSync(categoriesPath, 'utf8'));
  }

  const indexablePosts = posts.filter((post) => !isNoIndexPost(post));

  // Track latest real post date per category instead of using build timestamp
  const latestByCat = new Map<string, Date>();
  for (const post of indexablePosts) {
    const d = safeDate(post.updatedAt || post.date);
    const prev = latestByCat.get(post.category);
    if (!prev || d > prev) {
      latestByCat.set(post.category, d);
    }
  }

  const sitemapEntries: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: new Date('2026-12-11'),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/carlos-eden-lingan-borja/`,
      lastModified: new Date('2026-12-23'),
      changeFrequency: 'yearly',
      priority: 0.4,
    },
  ];

  categories
    .filter((cat) => cat.slug !== 'top' && (cat.count || 0) > 0)
    .forEach((cat) => {
      sitemapEntries.push({
        url: `${baseUrl}/${cat.slug}/`,
        lastModified: latestByCat.get(cat.slug) || new Date('2026-12-10'),
        changeFrequency: 'weekly',
        priority: 0.8,
      });
    });

  indexablePosts.forEach((post) => {
    sitemapEntries.push({
      url: `${baseUrl}/${post.category}/${post.slug}/`,
      lastModified: safeDate(post.updatedAt || post.date),
      changeFrequency: 'monthly',
      priority: 0.6,
    });
  });

  return sitemapEntries;
}
