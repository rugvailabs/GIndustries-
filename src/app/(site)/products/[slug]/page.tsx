import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import ContactCta from '@/components/ContactCta';
import ProductDetail from '@/components/shop/ProductDetail';
import { pageMetadata, SITE_NAME, absoluteUrl } from '@/lib/seo';
import { getProductBySlug, listActiveProducts } from '@/lib/shop/products';
import { paiseToRupees } from '@/lib/shop/money';

export async function generateStaticParams() {
  const products = await listActiveProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};

  return pageMetadata({
    title: product.name,
    description: product.tagline || product.description,
    path: `/products/${product.slug}`,
    image: product.image_url,
    imageAlt: product.image_alt,
  });
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: [absoluteUrl(product.image_url), ...product.images.map((img) => absoluteUrl(img.src))],
    sku: String(product.id),
    brand: { '@type': 'Brand', name: SITE_NAME },
    offers: {
      '@type': 'Offer',
      url: absoluteUrl(`/products/${product.slug}`),
      priceCurrency: product.currency,
      price: paiseToRupees(product.price_paise),
      availability: product.stock === null || product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
    },
  };

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-danger -- static, server-rendered JSON-LD from our own content */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      <PageHero
        image={product.image_url}
        imageAlt={product.image_alt}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Shop', href: '/products' }, { label: product.name }]}
        eyebrow={product.tag}
        title={product.name}
        subtitle={product.tagline}
      />

      <section className="section-pad">
        <div className="container">
          <ProductDetail product={product} />
        </div>
      </section>

      <ContactCta />
    </>
  );
}
