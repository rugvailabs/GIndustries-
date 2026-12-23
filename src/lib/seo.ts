import type { Metadata } from 'next';

export const SITE_URL = 'https://www.gindustries.co.in';
export const SITE_NAME = 'GIndustries';
export const DEFAULT_OG_IMAGE = '/images/og/default-team-shopfloor.jpg';

/** Prefixes SITE_URL onto a relative path; leaves already-absolute URLs (e.g. Cloudinary) untouched. */
export function absoluteUrl(src: string) {
  return src.startsWith('http') ? src : `${SITE_URL}${src}`;
}

type PageMetadataInput = {
  /** Page-level title, e.g. "About Us" — the site suffix is added automatically. */
  title: string;
  description: string;
  /** Route path starting with "/", e.g. "/about". Omit for the homepage. */
  path?: string;
  /** Path to a representative image for link previews, e.g. "/images/foo.jpg". */
  image?: string;
  imageAlt?: string;
};

/**
 * Builds a consistent Metadata object (title, description, canonical URL,
 * Open Graph, Twitter Card) for a single page. Keeps every route's social
 * and SEO metadata in sync without repeating the same boilerplate 11 times.
 */
export function pageMetadata({
  title,
  description,
  path = '',
  image = DEFAULT_OG_IMAGE,
  imageAlt,
}: PageMetadataInput): Metadata {
  const url = path ? `${SITE_URL}${path}` : `${SITE_URL}/`;
  const fullTitle = path ? `${title} — ${SITE_NAME}` : title;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: 'en_IN',
      type: 'website',
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: imageAlt || fullTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
