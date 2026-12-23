import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import ContactCta from '@/components/ContactCta';
import FAQSection from '@/components/FAQSection';
import EditableText from '@/components/edit/EditableText';
import ProductGrid from '@/components/shop/ProductGrid';
import { pageMetadata, SITE_NAME, SITE_URL, absoluteUrl } from '@/lib/seo';
import { getPageContent } from '@/lib/content';
import { PRODUCTS_DEFAULTS } from '@/content/pages/products';
import { listActiveProducts } from '@/lib/shop/products';
import { paiseToRupees } from '@/lib/shop/money';

export const metadata = pageMetadata({
  title: 'Shop — BESS Containers & Precision Components',
  description:
    'Order BESS containers, precision components, and custom enclosures directly from G Industries — add to cart and check out online, or enquire for a custom build.',
  path: '/products',
  image: '/images/og/products-shop.jpg',
  imageAlt: 'Large welded steel container chassis under fabrication at the G Industries BESS manufacturing unit',
});

export default async function ProductsPage() {
  const [content, products] = await Promise.all([
    getPageContent('products', PRODUCTS_DEFAULTS),
    listActiveProducts(),
  ]);
  const { hero, catalog, faqs, ctaHeadingLine1, ctaHeadingLine2, ctaHeadingEm, ctaSubcopy } = content;

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Custom Fabrication & Manufacturing',
    name: 'G Industries Product Catalog',
    provider: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    areaServed: 'IN',
    description:
      'BESS containers, precision-machined components, and custom enclosures — order standard products directly, or engage G Industries for custom fabrication.',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'G Industries Products',
      itemListElement: products.map((p, i) => ({
        '@type': 'Offer',
        position: i + 1,
        price: paiseToRupees(p.price_paise),
        priceCurrency: p.currency,
        itemOffered: {
          '@type': 'Product',
          name: p.name,
          description: p.description,
          image: absoluteUrl(p.image_url),
          offers: {
            '@type': 'Offer',
            url: absoluteUrl(`/products/${p.slug}`),
            price: paiseToRupees(p.price_paise),
            priceCurrency: p.currency,
            availability: p.stock === null || p.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
          },
        },
      })),
    },
  };

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-danger -- static, server-rendered JSON-LD from our own content */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <PageHero
        image={hero.image.src}
        imageAlt={hero.image.alt}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Shop' }]}
        editSlug="products"
        imagePath="hero.image"
        eyebrow={<EditableText slug="products" path="hero.eyebrow">{hero.eyebrow}</EditableText>}
        title={<EditableText slug="products" path="hero.title">{hero.title}</EditableText>}
        subtitle={<EditableText slug="products" path="hero.subtitle" multiline>{hero.subtitle}</EditableText>}
      />

      <section className="section-pad">
        <div className="container">
          <Reveal className="section-head">
            <div className="eyebrow"><EditableText slug="products" path="catalog.eyebrow">{catalog.eyebrow}</EditableText></div>
            <h2><EditableText slug="products" path="catalog.heading">{catalog.heading}</EditableText></h2>
            <p><EditableText slug="products" path="catalog.intro" multiline>{catalog.intro}</EditableText></p>
          </Reveal>
          {products.length > 0 ? (
            <ProductGrid products={products} />
          ) : (
            <p>No products are listed yet — check back soon, or get in touch for a custom build.</p>
          )}
        </div>
      </section>

      <FAQSection
        items={faqs.map((f, i) => ({
          q: <EditableText slug="products" path={`faqs.${i}.q`}>{f.q}</EditableText>,
          qText: f.q,
          a: <EditableText slug="products" path={`faqs.${i}.a`} multiline>{f.a}</EditableText>,
          aText: f.a,
        }))}
        eyebrow="Common Questions"
        title="Products, answered"
      />

      <ContactCta
        heading={
          <>
            <EditableText slug="products" path="ctaHeadingLine1">{ctaHeadingLine1}</EditableText>
            <br />
            <EditableText slug="products" path="ctaHeadingLine2">{ctaHeadingLine2}</EditableText>{' '}
            <em><EditableText slug="products" path="ctaHeadingEm">{ctaHeadingEm}</EditableText></em>
          </>
        }
        subcopy={<EditableText slug="products" path="ctaSubcopy" multiline>{ctaSubcopy}</EditableText>}
      />
    </>
  );
}
