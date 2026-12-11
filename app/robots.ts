import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/_next/'],
    },
    sitemap: [
      'https://recetasdeperu.com/sitemap.xml',
      'https://recetasdeperu.com/image-sitemap.xml',
    ],
  };
}
