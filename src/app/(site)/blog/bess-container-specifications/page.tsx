import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import ContactCta from '@/components/ContactCta';
import FAQSection from '@/components/FAQSection';
import { pageMetadata, SITE_NAME, SITE_URL } from '@/lib/seo';
import { getBlogPost } from '@/lib/blog';

const post = getBlogPost('bess-container-specifications')!;

export const metadata = pageMetadata({
  title: post.title,
  description:
    'What goes into a BESS container spec — standard sizes, typical capacity ranges, and the structural and safety requirements that matter.',
  path: '/blog/bess-container-specifications',
  image: '/images/og/bess-solutions.jpg',
  imageAlt: post.imageAlt,
});

const FAQS = [
  {
    q: 'What is the standard size of a BESS container?',
    a: 'The two most common form factors are 10-ft and 20-ft ISO-style containers, matching standard shipping container footprints so they integrate with existing lifting, transport, and site-layout equipment. Larger multi-container arrays are typically built from repeated 10-ft or 20-ft units rather than one oversized enclosure.',
  },
  {
    q: 'How much battery capacity fits in a 10-ft vs 20-ft container?',
    a: 'Capacity depends on the battery chemistry and module density chosen by the system integrator, not the container alone — a 20-ft container roughly doubles the usable floor area of a 10-ft unit, so it typically houses proportionally more battery racks, though exact kWh figures vary by project.',
  },
  {
    q: 'Does G Industries manufacture BESS containers to custom specifications?',
    a: 'Yes — every BESS container G Industries builds is fabricated to the client’s structural, thermal, and electrical requirements, in both 10-ft and 20-ft formats. See BESS Solutions for current capability details.',
  },
  {
    q: 'What IP rating does a BESS container typically need?',
    a: 'IP54 or higher is common for outdoor installations, protecting the internal electronics from dust and water ingress through gasketed panel seals and sealed cable-entry points. The exact rating required depends on the deployment environment and local site conditions.',
  },
  {
    q: 'What site preparation does a BESS container need before installation?',
    a: 'A level, load-rated foundation pad (concrete or compacted gravel), clearance on service-access sides for maintenance, ventilation clearance around the enclosure, and planned cable routing or conduit for grid interconnection — all best confirmed with the manufacturer before fabrication, not after delivery.',
  },
  {
    q: 'How long is a BESS container expected to last in service?',
    a: 'Well over a decade in typical deployments, which is why specification choices like corrosion-resistant coatings, durable door and panel hardware, and maintenance-friendly internal layout matter as much as the initial structural build.',
  },
  {
    q: 'How does thermal runaway risk affect a BESS container\'s design?',
    a: 'It directly shapes the enclosure spec — separation or barriers between battery racks to slow propagation between cells, detection systems sized to flag a developing event early, and ventilation or suppression provisions matched to the specific battery chemistry housed inside, rather than a generic fire-safety add-on applied after the structural design is finished.',
  },
];

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: post.title,
  description: post.excerpt,
  image: `${SITE_URL}${post.image}`,
  datePublished: post.datePublished,
  author: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
  publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
  mainEntityOfPage: `${SITE_URL}/blog/bess-container-specifications`,
};

export default function BessContainerSpecificationsPost() {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-danger -- static, server-rendered JSON-LD from our own content */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <PageHero
        image={post.image}
        imageAlt={post.imageAlt}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog' }, { label: 'BESS Container Specifications' }]}
        eyebrow="Resources"
        title="BESS container specifications: sizes, capacity & key requirements."
        subtitle="What actually goes into a spec sheet for a battery energy storage container — and why a purpose-built enclosure is not the same thing as a standard shipping container."
      />

      <section className="section-pad">
        <div className="container" style={{ maxWidth: '72ch' }}>
          <Reveal>
            <p style={{ fontSize: '1.08rem', color: 'var(--ink-soft)' }}>
              A Battery Energy Storage System (BESS) container looks, from the outside, like an oversized shipping
              container. Inside, it is closer to an industrial control room — one that has to survive years of
              continuous vibration, heat cycling, and electrical load without a single structural or thermal
              failure. The specification that governs a BESS enclosure reflects that gap.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>Standard container sizes</h2>
            <p>
              Most BESS deployments use one of two standard footprints, both derived from ISO shipping container
              dimensions so they remain compatible with existing cranes, flatbeds, and site layouts:
            </p>
            <ul style={{ margin: '1rem 0', paddingLeft: '1.4rem', color: 'var(--ink-soft)' }}>
              <li style={{ marginBottom: '0.5rem' }}><strong>10-ft containers</strong> — compact, high-density footprint suited to smaller commercial or distributed-energy sites where floor space is limited.</li>
              <li><strong>20-ft containers</strong> — roughly double the usable floor area, used for larger industrial or grid-scale deployments that need more battery racks per enclosure.</li>
            </ul>
            <p>
              Larger projects typically scale by adding more 10-ft or 20-ft units side by side rather than building a
              single oversized enclosure — it keeps transport, installation, and maintenance predictable.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>Capacity: why kWh figures vary</h2>
            <p>
              The energy capacity housed inside a given container size is determined by the battery modules and
              system integrator, not the enclosure itself — the same 20-ft footprint can hold meaningfully different
              kWh totals depending on cell chemistry, module density, and rack spacing required for cooling. Anyone
              quoting a single fixed kWh number for &ldquo;a 20-ft BESS container&rdquo; is simplifying; the
              container is the structural and thermal shell, and the real capacity figure comes from the battery
              system integrated into it.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>Structural requirements</h2>
            <p>
              A BESS container has to support the static weight of fully loaded battery racks — often several
              tonnes — for years without deflection or fatigue. That typically means:
            </p>
            <ul style={{ margin: '1rem 0', paddingLeft: '1.4rem', color: 'var(--ink-soft)' }}>
              <li style={{ marginBottom: '0.5rem' }}><strong>Steel I-beam chassis construction</strong>, engineered for continuous heavy structural loads rather than the lighter corrugated floors used in cargo containers.</li>
              <li style={{ marginBottom: '0.5rem' }}>Reinforced lifting and anchor points sized for the loaded (not empty) weight of the unit.</li>
              <li>Corrosion-resistant finishing appropriate to the deployment environment — coastal, industrial, or high-humidity sites each call for different treatment.</li>
            </ul>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>Thermal management and safety</h2>
            <p>
              Battery modules generate heat under load and are sensitive to it in storage — the enclosure design has
              to manage both. That usually involves climate control sized to the battery chemistry&apos;s operating
              window, sealed and gasketed panel joints to control humidity ingress, and fire-safety provisions
              (detection, suppression, and ventilation) appropriate to the energy density housed inside. None of
              this is optional: it is the difference between a BESS container and a standard shipping container with
              batteries bolted inside it.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>Materials and finish</h2>
            <p>
              The enclosure shell is typically fabricated from steel or stainless steel sheet, chosen for strength
              and weldability, with the chassis built from heavier structural steel sections sized to the loaded
              weight. The finish applied over that steel matters as much as the steel itself over a multi-year
              service life — a coating or paint system suited to the deployment environment (coastal sites need
              higher corrosion resistance than an inland industrial yard, for instance) protects the structure
              against the specific conditions it will actually sit in, rather than a generic finish applied
              regardless of where the container ends up.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>Ingress protection and electrical safety</h2>
            <p>
              A BESS enclosure typically needs to meet an IP (Ingress Protection) rating appropriate to its
              deployment environment — IP54 or higher is common for outdoor installations, protecting the electronics
              inside from dust and water intrusion through gasketed panel seals and cable-entry glands. On the
              electrical side, the enclosure design has to account for proper grounding and bonding of all metal
              components, isolation between high-voltage battery circuits and the structural chassis, and clearly
              labeled disconnect points for maintenance and emergency response — details that matter as much to
              safety compliance as the battery system itself.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>Fire safety and thermal runaway</h2>
            <p>
              Lithium-based battery systems carry a known risk of thermal runaway — a failure where a damaged or
              overheated cell triggers a self-sustaining chain reaction in neighboring cells. A BESS enclosure
              specification generally needs to account for this directly: adequate separation or barriers between
              battery racks to slow propagation, detection systems that can flag a developing thermal event before
              it escalates, and ventilation or suppression provisions sized to the specific battery chemistry housed
              inside. These aren\'t generic fire-safety add-ons; they\'re specified around the particular failure mode
              of the battery system the enclosure is built to contain, which is part of why the battery integrator
              and the container fabricator need to coordinate on the enclosure spec rather than treating it as an
              empty box delivered separately.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>Site integration requirements</h2>
            <p>
              A BESS container doesn\'t simply get placed on a site — it needs a prepared foundation pad (typically
              a level concrete or compacted gravel base) rated for its fully loaded weight, adequate clearance on
              service-access sides for battery rack maintenance and cable routing, and ventilation clearance so the
              enclosure\'s cooling system isn\'t starved by nearby structures or other containers. Site layout also
              has to account for fire-separation distances between adjacent containers in a multi-unit array, and
              cable-trench or conduit routing for grid interconnection — all of which should be confirmed with the
              container manufacturer and site engineer before fabrication begins, not worked out after delivery.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>Electrical interface and grid interconnection</h2>
            <p>
              Beyond housing the battery racks themselves, the enclosure has to provide a clean, accessible interface
              for the electrical systems that connect it to the wider installation — cable entry points sized and
              sealed for the conductor gauges involved, clearly accessible junction and disconnect points for
              commissioning and maintenance, and enough internal routing space that cabling isn\'t crammed in around
              battery racks after the fact. For grid-tied deployments, this interface also needs to coordinate with
              whatever inverter and switchgear equipment sits alongside the container, which is one more reason the
              enclosure spec gets finalized in coordination with the broader system design rather than treated as an
              independent, standalone box.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>Service life and maintenance access</h2>
            <p>
              A BESS container is generally expected to remain in service for well over a decade, which shapes
              several specification choices beyond the initial build: corrosion-resistant coatings need to hold up
              over that full service life, not just survive initial inspection; door and panel hardware needs to
              remain serviceable after years of outdoor exposure; and the internal layout needs enough clearance for
              a technician to physically access and replace individual battery racks or modules without disturbing
              the rest of the installation. Specifying for day-one commissioning and specifying for a 15-plus-year
              service life are different exercises, and the structural and material choices in the enclosure reflect
              which one the project is actually planning for.
            </p>
          </Reveal>

          <Reveal>
            <p style={{ marginTop: 'var(--space-5)' }}>
              G&nbsp;Industries manufactures both 10-ft and 20-ft BESS containers, engineered around structural
              integrity, thermal management, and operational safety under the same ISO 9001:2015 Quality Management
              System applied to every delivery. See <Link href="/bess-solutions">BESS Solutions</Link> for current
              capability details, or <Link href="/manufacturing-fabrication">Manufacturing &amp; Fabrication</Link>{' '}
              for how the structural chassis itself gets built.
            </p>
          </Reveal>
        </div>
      </section>

      <FAQSection items={FAQS} eyebrow="Common Questions" title="BESS container specs, answered" />

      <ContactCta
        heading={<>Have a BESS container <br /> spec to quote?</>}
        subcopy="Share your capacity, footprint, and site requirements and the team will follow up directly."
      />
    </>
  );
}
