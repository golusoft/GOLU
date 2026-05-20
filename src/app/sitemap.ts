import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site';
import { allTools } from '@/lib/tools';
import { categories } from '@/lib/categories';
import { blogPosts } from '@/lib/blog';

export const revalidate = 3600; // refresh hourly

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const now = new Date();

  const staticPaths: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: 'daily', priority: 1.0, lastModified: now },
    { url: `${base}/tools`, changeFrequency: 'daily', priority: 0.9, lastModified: now },
    { url: `${base}/categories`, changeFrequency: 'weekly', priority: 0.8, lastModified: now },
    { url: `${base}/trending`, changeFrequency: 'daily', priority: 0.8, lastModified: now },
    { url: `${base}/new`, changeFrequency: 'daily', priority: 0.7, lastModified: now },
    { url: `${base}/search`, changeFrequency: 'weekly', priority: 0.5, lastModified: now },
    { url: `${base}/blog`, changeFrequency: 'weekly', priority: 0.7, lastModified: now },
    { url: `${base}/about`, changeFrequency: 'monthly', priority: 0.4, lastModified: now },
    { url: `${base}/contact`, changeFrequency: 'monthly', priority: 0.4, lastModified: now },
    { url: `${base}/support`, changeFrequency: 'monthly', priority: 0.3, lastModified: now },
    { url: `${base}/feedback`, changeFrequency: 'monthly', priority: 0.3, lastModified: now },
    { url: `${base}/faq`, changeFrequency: 'monthly', priority: 0.5, lastModified: now },
    { url: `${base}/privacy`, changeFrequency: 'yearly', priority: 0.3, lastModified: now },
    { url: `${base}/terms`, changeFrequency: 'yearly', priority: 0.3, lastModified: now },
    { url: `${base}/disclaimer`, changeFrequency: 'yearly', priority: 0.3, lastModified: now },
    { url: `${base}/dmca`, changeFrequency: 'yearly', priority: 0.3, lastModified: now },
    { url: `${base}/cookies`, changeFrequency: 'yearly', priority: 0.3, lastModified: now }
  ];

  const toolPaths: MetadataRoute.Sitemap = allTools.map((t) => ({
    url: `${base}/tools/${t.slug}`,
    changeFrequency: 'weekly',
    priority: t.trending ? 0.9 : 0.7,
    lastModified: now
  }));

  const categoryPaths: MetadataRoute.Sitemap = categories.map((c) => ({
    url: `${base}/categories/${c.slug}`,
    changeFrequency: 'weekly',
    priority: 0.7,
    lastModified: now
  }));

  const blogPaths: MetadataRoute.Sitemap = blogPosts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    changeFrequency: 'monthly',
    priority: 0.6,
    lastModified: new Date(p.date)
  }));

  return [...staticPaths, ...toolPaths, ...categoryPaths, ...blogPaths];
}
