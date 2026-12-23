import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import ContactCta from '@/components/ContactCta';
import FAQSection from '@/components/FAQSection';
import { pageMetadata, SITE_NAME, SITE_URL } from '@/lib/seo';
import { getBlogPost } from '@/lib/blog';

const post = getBlogPost('how-bess-containers-are-made')!;

export const metadata = pageMetadata({
  title: post.title,
  description:
    'From CAD model to dispatch — the design, fabrication, and finishing stages a BESS container goes through before it reaches the field.',
  path: '/blog/how-bess-containers-are-made',
  image: '/images/og/bess-solutions.jpg',
  imageAlt: post.imageAlt,
});

const FAQS = [
  {
    q: 'How long does it take to manufacture a BESS container?',
    a: 'Timelines depend on container size, specification complexity, and current shop load — structural simulation and design sign-off happen before fabrication begins, so an accurate schedule is usually only possible once the specification is finalized.',
  },
  {
    q: 'Is structural simulation really necessary before fabrication starts?',
    a: 'Yes. Finite Element Analysis (FEA) tests how the chassis and enclosure will behave under real operating loads before any steel is cut — catching a structural weakness on a CAD model is far cheaper than catching it after fabrication.',
  },
  {
    q: 'Does G Industries handle the full BESS container build in-house?',
    a: 'Yes — design, structural simulation, fabrication, and finishing are all carried out under one roof, so a validated design moves directly into production without being handed off between vendors.',
  },
  {
    q: 'What happens during the scoping stage, before design even begins?',
    a: 'Battery capacity and chemistry, footprint, deployment environment, and site constraints like foundation type and grid-interconnection requirements all get established before any CAD work starts — catching a specification gap here is far cheaper than discovering it after fabrication has begun.',
  },
  {
    q: 'What quality checks happen before a BESS container is dispatched?',
    a: 'Dimensional inspection against the original CAD specification, checking welds, panel fit, door and hardware operation, and electrical mounting points — all backed by a documented ISO 9001:2015 Quality Management System. The unit only moves to dispatch after sign-off.',
  },
  {
    q: 'Does site preparation happen before or after the container is built?',
    a: 'Site requirements — foundation pad, access clearance, grid-interconnection routing — are established during the initial scoping stage, well before fabrication begins, so the container is built to integrate with a specific site rather than needing site modifications after delivery.',
  },
  {
    q: 'Why are BESS containers built to standard 10-ft or 20-ft sizes instead of custom dimensions?',
    a: 'Those footprints match standard ISO shipping container dimensions, keeping the finished unit compatible with existing flatbed trailers, cranes, and freight-handling equipment. A non-standard size would complicate transport and site handling without a corresponding benefit for most deployments.',
  },
  {
    q: 'What goes wrong if a stage like FEA or finishing gets skipped to save time?',
    a: 'The failure usually doesn\'t show up immediately — a design that skips simulation can look fine on delivery and still fail under real transport vibration or thermal cycling later, and a finish that skips proper environmental matching can fail years earlier than it should. That is why each stage is treated as a gate: fabrication doesn\'t start until design passes simulation, and dispatch doesn\'t happen until the unit passes inspection.',
  },
  {
    q: 'What documentation should come with a finished BESS container?',
    a: 'As-built drawings reflecting any changes made during fabrication, dimensional inspection records confirming the unit matches specification, and material or finish certificates relevant to the deployment environment — documentation a site engineer or maintenance technician will reference years into the container\'s service life.',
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
  mainEntityOfPage: `${SITE_URL}/blog/how-bess-containers-are-made`,
};

export default function HowBessContainersAreMadePost() {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-danger -- static, server-rendered JSON-LD from our own content */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <PageHero
        image={post.image}
        imageAlt={post.imageAlt}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog' }, { label: 'How BESS Containers Are Made' }]}
        eyebrow="Resources"
        title="How battery energy storage containers are manufactured."
        subtitle="From CAD model to dispatch — the design, fabrication, and finishing stages a BESS container goes through before it is ready to house battery modules in the field."
      />

      <section className="section-pad">
        <div className="container" style={{ maxWidth: '72ch' }}>
          <Reveal>
            <p style={{ fontSize: '1.08rem', color: 'var(--ink-soft)' }}>
              A finished BESS container is the end of a process that starts well before any sheet metal gets cut.
              Here is what that process actually looks like, stage by stage — from the first conversation about
              capacity and site requirements through to a dispatched, inspected unit ready for installation.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>1. Scoping the specification</h2>
            <p>
              Before any drawing is opened, the project starts with the requirements that will shape every decision
              downstream: battery capacity and chemistry, footprint (typically 10-ft or 20-ft), the deployment
              environment (coastal, industrial, high-humidity, or otherwise), and site-specific constraints like
              foundation type, access clearance, and grid-interconnection requirements. Getting this scoping stage
              right matters disproportionately — a specification gap discovered after fabrication begins is far more
              expensive to fix than one caught in the first conversation.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>2. Design and structural simulation</h2>
            <p>
              With the specification set, the container takes shape as a 3D parametric CAD model, built around the
              client&apos;s capacity, footprint, and site requirements. Before any fabrication begins, the design goes
              through Finite Element Analysis (FEA) — computer-based stress, thermal, and structural simulation that
              tests how the chassis and enclosure will behave under real operating and transport loads, including the
              static weight of fully loaded battery racks, vibration during transport, and thermal cycling once in
              service. This is where a structural weakness gets caught and corrected, while it still only costs a
              design revision rather than rework on finished steel. See{' '}
              <Link href="/engineering-design">Engineering &amp; Design</Link> for more on how this stage works.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>3. Chassis fabrication</h2>
            <p>
              Once the design is validated, fabrication starts with the structural base — a steel I-beam chassis cut,
              formed, and welded to carry the full loaded weight of the battery racks it will eventually hold, not
              the lighter corrugated flooring used in standard shipping containers. This stage uses the same
              heavy-duty cutting, forming, and welding capability behind every structural job on the shop floor: laser
              or plasma cutting for dimensional accuracy, CNC press braking for panel forming, and MIG, TIG, or ARC
              welding depending on the joint and material thickness involved — heavier structural welds typically
              call for ARC or MIG, while precision joints use TIG. See{' '}
              <Link href="/machinery">Machinery &amp; Equipment</Link> for the specific equipment used at each step.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>4. Enclosure panels and assembly</h2>
            <p>
              With the chassis complete, the outer enclosure panels are formed, welded, and fitted — including the
              access doors, ventilation and cable-entry points, and any thermal-management hardware the specification
              calls for. Panel joints are sealed to control humidity ingress and meet the ingress-protection rating
              the deployment environment requires, and mounting points for electrical and battery racking are fitted
              at this stage so there is no on-site drilling or modification once the container ships. Wherever the
              specification calls for fire-detection or suppression provisions, the hardware and routing for those
              systems are built in now too, rather than retrofitted after the enclosure is sealed.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>5. Finishing and surface treatment</h2>
            <p>
              Every welded structure moves through surface treatment — cleaning, deburring, coating, and finishing —
              for corrosion resistance appropriate to the deployment environment. A container headed for a coastal
              site needs a different finish specification than one going to an inland industrial yard, and getting
              this stage right is what determines whether the structure still performs reliably ten or more years
              into its service life, not just at commissioning. Fabrication and finishing happen under one roof
              specifically so this step is never skipped or outsourced on a tight schedule.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>6. Quality inspection and dispatch</h2>
            <p>
              Before a container leaves the facility, it goes through dimensional inspection against the original
              CAD specification, backed by a documented ISO 9001:2015 Quality Management System — checking that
              welds, panel fit, door and hardware operation, and electrical mounting points all match what was
              designed and simulated, not just that the unit looks complete. Only after sign-off does the unit move
              to dispatch. See <Link href="/quality-certifications">Quality &amp; Certifications</Link> for how this
              inspection stage is governed.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>Transport considerations</h2>
            <p>
              A fully built BESS container is a heavy, oversized load, which shapes decisions made much earlier in
              the process than it might seem. The 10-ft and 20-ft footprints aren&apos;t arbitrary — they match
              standard ISO shipping container dimensions specifically so the unit remains compatible with existing
              flatbed trailers, cranes, and port or rail handling equipment used for ordinary freight. Lifting and
              anchor points are engineered and positioned during the design stage for the loaded, not empty, weight
              of the finished unit, and route and site-access planning for a flatbed delivery typically starts well
              before the container is fabrication-complete, so transport is never the bottleneck holding up a
              finished unit from reaching site.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>7. Delivery and site integration</h2>
            <p>
              Once dispatched, the container still has to land on a prepared site — a foundation pad rated for its
              fully loaded weight, with the access clearance and grid-interconnection routing confirmed during the
              original scoping stage. Because those site requirements were established before fabrication began
              rather than discovered on delivery day, the unit is built to integrate with the site it was designed
              for, not adapted to it after the fact.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>Documentation handed over with the container</h2>
            <p>
              A finished BESS container should arrive with more than just the physical unit. Under a documented
              ISO 9001:2015 Quality Management System, that typically includes the as-built drawings reflecting any
              changes made during fabrication, the dimensional inspection records confirming the unit matches
              specification, and material or finish certificates relevant to the environment it is being deployed
              into. That paperwork matters beyond commissioning — it is what a site engineer or future maintenance
              technician references years into the container&apos;s service life, long after the people who built it
              have moved on to other projects.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>Why the sequence matters</h2>
            <p>
              Skipping or compressing any of these stages tends to show up later, not immediately. A design that
              skips FEA can look fine on paper and still fail under real transport vibration or thermal cycling once
              in service. A chassis welded without matching the process to the joint and material thickness can pass
              a visual inspection and still carry a weak point under sustained load. A finish applied without
              accounting for the deployment environment can look identical to the correct one on delivery day and
              still fail years earlier than it should. None of these failure modes are obvious at handover — they
              surface in service, which is exactly why each stage is treated as a gate rather than a formality: a
              design doesn&apos;t move to fabrication until it passes simulation, and a unit doesn&apos;t move to
              dispatch until it passes inspection.
            </p>
          </Reveal>

          <Reveal>
            <p style={{ marginTop: 'var(--space-5)' }}>
              G&nbsp;Industries carries out every one of these stages internally — scoping, design, simulation,
              fabrication, finishing, and inspection — so a validated BESS container design moves directly into
              production without being handed off between separate vendors. See{' '}
              <Link href="/bess-solutions">BESS Solutions</Link> for current capability and container sizes.
            </p>
          </Reveal>
        </div>
      </section>

      <FAQSection items={FAQS} eyebrow="Common Questions" title="BESS container manufacturing, answered" />

      <ContactCta
        heading={<>Ready to build your <br /> BESS container?</>}
        subcopy="Share your project requirements and the team will walk you through design, timeline, and specification."
      />
    </>
  );
}
