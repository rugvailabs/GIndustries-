import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import ContactCta from '@/components/ContactCta';
import FAQSection from '@/components/FAQSection';
import EditableText from '@/components/edit/EditableText';
import EditableImage from '@/components/edit/EditableImage';
import { IconStructural, IconDroplet, IconShieldCheck } from '@/components/icons';
import { pageMetadata, SITE_NAME, SITE_URL } from '@/lib/seo';
import { getPageContent } from '@/lib/content';
import { EV_CHARGER_MANUFACTURING_DEFAULTS } from '@/content/pages/ev-charger-manufacturing';

const SLUG = 'ev-charger-manufacturing';

export const metadata: Metadata = pageMetadata({
  title: 'EV Charger Manufacturing',
  description:
    'EV charger manufacturer in Hyderabad — the 15 AMP EV Electric Bike Charger, built through precision CNC machining and in-house enclosure fabrication under ISO 9001:2015.',
  path: '/ev-charger-manufacturing',
  image: '/quality-images/IMG_20261021_103942.jpg',
  imageAlt: 'Stacked laser-cut and welded sheet metal enclosures ready for assembly',
});

const EV_CHARGER_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'EV Charger Manufacturing',
  name: 'EV Charger Manufacturing',
  provider: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
  areaServed: 'IN',
  description:
    'EV charger manufacturing — the 15 AMP EV Electric Bike Charger, built through precision CNC machining and in-house enclosure fabrication, inspected under ISO 9001:2015.',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'EV Charger Products',
    itemListElement: [
      { '@type': 'Offer', position: 1, itemOffered: { '@type': 'Product', name: '15 AMP EV Electric Bike Charger', description: 'EV electric bike charger manufactured in-house as part of the G Industries EV product line.' } },
    ],
  },
};

const PROCESS_ICONS = [IconStructural, IconDroplet, IconShieldCheck];

export default async function EvChargerManufacturingPage() {
  const content = await getPageContent(SLUG, EV_CHARGER_MANUFACTURING_DEFAULTS);
  const { hero, process, split, specs, faqs, ctaImage } = content;

  const faqItems = faqs.map((f, i) => ({
    q: <EditableText slug={SLUG} path={`faqs.${i}.q`}>{f.q}</EditableText>,
    qText: f.q,
    a: <EditableText slug={SLUG} path={`faqs.${i}.a`} multiline>{f.a}</EditableText>,
    aText: f.a,
  }));

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-danger -- static, server-rendered JSON-LD from our own content */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(EV_CHARGER_JSON_LD) }} />
      <PageHero
        image={hero.image.src}
        imageAlt={hero.image.alt}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Industries' }, { label: 'EV Charger Manufacturing' }]}
        eyebrow={<EditableText slug={SLUG} path="hero.eyebrow">{hero.eyebrow}</EditableText>}
        title={<EditableText slug={SLUG} path="hero.title">{hero.title}</EditableText>}
        subtitle={<EditableText slug={SLUG} path="hero.subtitle" multiline>{hero.subtitle}</EditableText>}
        editSlug={SLUG}
        imagePath="hero.image"
      />

      <section className="section-pad">
        <div className="container">
          <Reveal className="section-head">
            <div className="eyebrow"><EditableText slug={SLUG} path="process.eyebrow">{process.eyebrow}</EditableText></div>
            <h2><EditableText slug={SLUG} path="process.heading">{process.heading}</EditableText></h2>
            <p><EditableText slug={SLUG} path="process.intro" multiline>{process.intro}</EditableText></p>
          </Reveal>

          <div className="capability-grid reveal-group">
            {process.items.map((item, i) => {
              const Icon = PROCESS_ICONS[i] ?? PROCESS_ICONS[PROCESS_ICONS.length - 1];
              return (
                <Reveal key={i} className="capability-card" index={i}>
                  <div className="icon"><Icon /></div>
                  <h3><EditableText slug={SLUG} path={`process.items.${i}.title`}>{item.title}</EditableText></h3>
                  <p><EditableText slug={SLUG} path={`process.items.${i}.copy`} multiline>{item.copy}</EditableText></p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <Reveal className="split-section">
            <div className="split-media">
              <EditableImage slug={SLUG} path="split.image" src={split.image.src} alt={split.image.alt} width={2400} height={1800} sizes="(max-width: 900px) 100vw, 50vw" />
              <figcaption><EditableText slug={SLUG} path="split.caption">{split.caption}</EditableText></figcaption>
            </div>
            <div className="split-copy">
              <div className="eyebrow"><EditableText slug={SLUG} path="split.eyebrow">{split.eyebrow}</EditableText></div>
              <h2><EditableText slug={SLUG} path="split.heading">{split.heading}</EditableText></h2>
              <p><EditableText slug={SLUG} path="split.para1" multiline>{split.para1}</EditableText></p>
              <p><EditableText slug={SLUG} path="split.para2" multiline>{split.para2}</EditableText></p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <Reveal className="section-head">
            <div className="eyebrow">Product Line</div>
            <h2>EV charger, manufactured in-house</h2>
          </Reveal>
          <Reveal className="bess-specs" style={{ maxWidth: 560, margin: '0 auto' }}>
            {specs.map((spec, i) => (
              <div className="bess-spec" key={i}>
                <div className="tag"><EditableText slug={SLUG} path={`specs.${i}.tag`}>{spec.tag}</EditableText></div>
                <div>
                  <h4><EditableText slug={SLUG} path={`specs.${i}.title`}>{spec.title}</EditableText></h4>
                  <p><EditableText slug={SLUG} path={`specs.${i}.copy`} multiline>{spec.copy}</EditableText></p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <FAQSection items={faqItems} eyebrow="Common Questions" title="EV charger manufacturing, answered" />

      <ContactCta image={ctaImage.src} editSlug={SLUG} imagePath="ctaImage" />
    </>
  );
}
