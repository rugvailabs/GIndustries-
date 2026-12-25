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
import { LT_PANELS_SWITCHGEAR_DEFAULTS } from '@/content/pages/lt-panels-switchgear';

const SLUG = 'lt-panels-switchgear';

export const metadata: Metadata = pageMetadata({
  title: 'LT Panels & Switchgear Fabrication',
  description:
    'LT panel and switchgear fabrication in Hyderabad — enclosures cut, formed, welded and finished in-house at Unit 1, under an ISO 9001:2015 Quality Management System.',
  path: '/lt-panels-switchgear',
  image: '/quality-images/IMG_20261021_103942.jpg',
  imageAlt: 'Stacked laser-cut and welded sheet metal enclosures ready for assembly',
});

const LT_PANELS_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'LT Panel & Switchgear Fabrication',
  name: 'LT Panel & Switchgear Fabrication',
  provider: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
  areaServed: 'IN',
  description:
    'LT panel and switchgear enclosure fabrication — cut, formed, welded and finished in-house at Unit 1, built to the same dimensional and quality standards applied across all industrial work.',
};

const PROCESS_ICONS = [IconStructural, IconDroplet, IconShieldCheck];

export default async function LtPanelsSwitchgearPage() {
  const content = await getPageContent(SLUG, LT_PANELS_SWITCHGEAR_DEFAULTS);
  const { hero, process, split, faqs, ctaImage } = content;

  const faqItems = faqs.map((f, i) => ({
    q: <EditableText slug={SLUG} path={`faqs.${i}.q`}>{f.q}</EditableText>,
    qText: f.q,
    a: <EditableText slug={SLUG} path={`faqs.${i}.a`} multiline>{f.a}</EditableText>,
    aText: f.a,
  }));

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-danger -- static, server-rendered JSON-LD from our own content */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LT_PANELS_JSON_LD) }} />
      <PageHero
        image={hero.image.src}
        imageAlt={hero.image.alt}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Industries' }, { label: 'LT Panels & Switchgear' }]}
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

      <FAQSection items={faqItems} eyebrow="Common Questions" title="LT panels & switchgear, answered" />

      <ContactCta image={ctaImage.src} editSlug={SLUG} imagePath="ctaImage" />
    </>
  );
}
