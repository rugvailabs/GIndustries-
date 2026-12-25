import type { MetadataRoute } from 'next';
import { BLOG_POSTS } from '@/lib/blog';
import { listActiveProducts } from '@/lib/shop/products';

const BASE_URL = 'https://www.gindustries.co.in';

const ROUTES = [
  '',
  '/about',
  '/engineering-design',
  '/manufacturing-fabrication',
  '/industries',
  '/bess-solutions',
  '/lt-panels-switchgear',
  '/ev-charger-manufacturing',
  '/products',
  '/facilities',
  '/machinery',
  '/projects',
  '/quality-certifications',
  '/clients',
  '/contact',
  '/blog',
  '/privacy-policy',
  '/terms-conditions',
  '/shipping-policy',
  '/refund-policy',
];

// Derived from BLOG_POSTS (the single source of truth for blog slugs) so a new
// post is picked up automatically instead of needing a second route list here.
const BLOG_ROUTES = BLOG_POSTS.map((post) => `/blog/${post.slug}`);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await listActiveProducts();

  return [
    ...ROUTES.map((route) => ({
      url: route === '' ? `${BASE_URL}/` : `${BASE_URL}${route}`,
      changeFrequency: route === '' ? ('weekly' as const) : ('monthly' as const),
      priority: route === '' ? 1 : 0.7,
    })),
    ...BLOG_ROUTES.map((route) => ({
      url: `${BASE_URL}${route}`,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...products.map((p) => ({
      url: `${BASE_URL}/products/${p.slug}`,
      lastModified: new Date(p.updated_at),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
  ];
}
