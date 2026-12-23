import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import ContactCta from '@/components/ContactCta';
import FAQSection from '@/components/FAQSection';
import { pageMetadata, SITE_NAME, SITE_URL } from '@/lib/seo';
import { getBlogPost } from '@/lib/blog';

const post = getBlogPost('arc-vs-mig-vs-tig-welding')!;

export const metadata = pageMetadata({
  title: post.title,
  description:
    'A plain-language guide to ARC, MIG, and TIG welding — what each process does best, and when a fabricator chooses one over the others.',
  path: '/blog/arc-vs-mig-vs-tig-welding',
  image: '/images/og/engineering-design.jpg',
  imageAlt: post.imageAlt,
});

const FAQS = [
  {
    q: 'Which welding process is strongest?',
    a: 'All three can produce strong, code-compliant welds when used correctly — strength depends more on joint design, material, and welder skill than the process itself. The real question is usually which process suits the material thickness, finish requirement, and production volume.',
  },
  {
    q: 'Which welding process is fastest for production work?',
    a: 'MIG welding is generally the fastest of the three for medium-thickness sheet metal and structural work, since the wire feed is continuous — this is why it is the default choice for high-volume fabrication.',
  },
  {
    q: 'What welding equipment does G Industries operate?',
    a: 'TIG welding (500 Amp AC/DC), MIG welding (400A and 200A, multiple units), ARC welding (200 Amp), and laser welding (1.5 kW, five installed stations) — covering heavy structural welds through to fine, precision joins. See Machinery & Equipment for details.',
  },
  {
    q: 'Can ARC welding be done outdoors, unlike MIG or TIG?',
    a: 'Yes — this is one of ARC welding\'s main advantages. Its flux coating generates its own shielding gas as it burns, so it isn\'t disrupted by wind the way MIG or TIG\'s externally supplied gas shield can be, making ARC the practical choice for site work and outdoor repairs.',
  },
  {
    q: 'Why is TIG welding more expensive than MIG or ARC?',
    a: 'TIG equipment costs more upfront due to its precise current control and arc-starting hardware, and its consumables (filler rod plus continuous argon gas flow) cost more per inch of weld than MIG wire or ARC electrodes. The time investment to reach a professional skill level is also considerably higher, since the process is entirely manually controlled.',
  },
  {
    q: 'Does one fabrication project ever use more than one welding process?',
    a: 'Often, yes. A structural chassis might be welded with ARC or MIG for speed and strength on thicker material, while a visible enclosure panel on the same build is finished with TIG for a cleaner weld — the process is chosen per joint, not applied uniformly across an entire project.',
  },
  {
    q: 'What safety equipment is needed for each welding process?',
    a: 'All three require a welding helmet with the correct shade lens, flame-resistant clothing, and gloves. ARC and MIG also need good ventilation for fume and gas extraction, while TIG\'s closer working distance and concentrated arc heat put extra emphasis on correct eye protection and careful handling of the high-frequency arc starter.',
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
  mainEntityOfPage: `${SITE_URL}/blog/arc-vs-mig-vs-tig-welding`,
};

export default function ArcVsMigVsTigPost() {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-danger -- static, server-rendered JSON-LD from our own content */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <PageHero
        image={post.image}
        imageAlt={post.imageAlt}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog' }, { label: 'ARC vs MIG vs TIG Welding' }]}
        eyebrow="Resources"
        title="ARC vs MIG vs TIG welding: what's the difference?"
        subtitle="Three welding processes, three very different jobs. A plain-language guide to when a fabricator reaches for stick, wire-fed, or tungsten-arc welding — and why."
      />

      <section className="section-pad">
        <div className="container" style={{ maxWidth: '72ch' }}>
          <Reveal>
            <p style={{ fontSize: '1.08rem', color: 'var(--ink-soft)' }}>
              ARC, MIG, and TIG are the three welding processes behind most fabrication work, and the choice between
              them is rarely about which is &ldquo;best&rdquo; — it is about matching the process to the material,
              joint, and finish the job actually calls for.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>ARC welding (Shielded Metal Arc Welding / &ldquo;stick&rdquo;)</h2>
            <p>
              ARC welding strikes an electric arc between a consumable, flux-coated electrode and the workpiece —
              the flux coating burns off to shield the weld pool from contamination, so no separate shielding gas is
              needed. That makes it rugged and well suited to outdoor or less-controlled environments, thicker
              structural steel, and heavy-duty repair work. It is slower and leaves rougher, less precise welds than
              MIG or TIG, which is why it is typically chosen for strength and durability over finish.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>MIG welding (Gas Metal Arc Welding)</h2>
            <p>
              MIG welding feeds a continuous wire electrode through a welding gun, shielded by an externally supplied
              inert gas. The continuous feed makes it considerably faster than ARC or TIG, and the shielding gas
              produces a cleaner weld with less spatter — which is why MIG is the default choice for medium-gauge
              sheet metal and structural fabrication at production volume, including enclosures, brackets, and
              container chassis work.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>TIG welding (Gas Tungsten Arc Welding)</h2>
            <p>
              TIG welding uses a non-consumable tungsten electrode and a separate filler rod, with inert gas
              shielding and far more manual control over the arc than MIG or ARC. That control produces the
              cleanest, most precise welds of the three — but it is also the slowest and the most dependent on
              operator skill. TIG is the usual choice for thin materials, visible welds where finish matters, and
              joins where precision outweighs speed.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>Shielding gas and consumables</h2>
            <p>
              Part of why these processes behave so differently comes down to how each one protects the weld pool
              from atmospheric contamination. ARC welding relies entirely on its flux coating — as the electrode
              burns, the flux vaporizes into a shielding gas and leaves a slag layer over the cooling weld, which is
              chipped away afterward. That self-contained shielding is exactly why ARC tolerates wind and outdoor
              conditions that would blow away the gas shield on a MIG or TIG weld. MIG and TIG both rely on an
              externally fed inert gas — typically argon, or an argon/CO₂ blend for MIG on steel — delivered through
              the torch nozzle in a continuous shroud around the arc. That makes both far better suited to indoor,
              controlled shop conditions, since any draft strong enough to disturb the gas flow can introduce
              porosity into the weld.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>Common weld defects, and how the process affects them</h2>
            <p>
              Each process has its own characteristic failure modes, which is part of why experienced fabricators
              pick a process for the job rather than defaulting to one for everything. ARC welding, done poorly, is
              prone to slag inclusions (flux residue trapped in the weld) and spatter — both avoidable with correct
              technique, but more forgiving to get slightly wrong than TIG. MIG welding\'s main risk is porosity from
              gas-shielding disruption, along with burn-through on thin material if the wire feed and travel speed
              aren\'t matched to the gauge. TIG, despite producing the cleanest welds when done well, is the least
              forgiving of the three — it is entirely manually controlled, so operator skill has an outsized effect
              on consistency, and burn-through on thin sheet is a real risk if heat input isn\'t carefully managed.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>Cost and skill considerations</h2>
            <p>
              Equipment cost roughly mirrors the order they\'re usually learned in: ARC welders are the simplest and
              least expensive machines, MIG sits in the middle, and TIG setups — with their separate high-frequency
              arc starters and precise current control — tend to cost more. Consumables tell a similar story: ARC
              electrodes are cheap and simple to stock; MIG wire is sold by the spool and is efficient for high
              production volume; TIG filler rod plus argon gas usage adds up faster per inch of weld, which is part
              of why TIG is reserved for joints where the finish quality actually justifies the cost, rather than
              used by default. Operator skill follows the same pattern — ARC is the easiest to learn adequately, MIG
              is forgiving enough for high-volume production work, and TIG takes considerably longer to master to a
              professional standard because of how much the result depends on steady, practiced hand control.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>Where each process came from</h2>
            <p>
              The order these processes were developed roughly tracks their complexity. Shielded Metal Arc (ARC/stick)
              welding dates to the early 20th century and became the dominant structural welding method through both
              World Wars, prized for being simple, portable, and usable in the field. Gas Metal Arc (MIG) welding
              emerged commercially in the mid-20th century, developed to weld aluminum faster than TIG allowed, and
              was quickly adopted across the automotive and general fabrication industries once it proved effective
              on steel too — its speed made high-volume production welding practical in a way ARC never could.
              Gas Tungsten Arc (TIG) welding was developed around the same era originally for welding magnesium and
              aluminum in aircraft manufacturing, where weld integrity and finish had to meet aerospace tolerances —
              which is still why TIG remains the standard where precision outweighs speed.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>Safety considerations across the three processes</h2>
            <p>
              All three processes call for standard arc-welding PPE — a welding helmet with the correct shade lens,
              flame-resistant clothing, and gloves — but the specific risks differ enough to matter. ARC welding
              produces heavier spatter and UV exposure, and its flux fumes need adequate ventilation or extraction.
              MIG welding\'s continuous wire feed and shielding gas mean good ventilation matters just as much, since
              gas buildup in an enclosed space is a real hazard alongside the fumes. TIG welding produces the least
              spatter and fume of the three, but its high-frequency arc starter and more concentrated heat at the
              tungsten tip call for careful handling, and the process is often done at closer working distance, which
              raises the stakes on correct eye protection.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>Choosing between them</h2>
            <p>
              In practice, a single fabrication project often uses more than one process: ARC or MIG for the heavy
              structural chassis, and TIG for visible joints or thinner enclosure panels where finish quality
              matters. A BESS container chassis, for example, might be welded with ARC or MIG for its primary
              structural frame — where speed and strength on thicker steel matter most — while a precision enclosure
              panel on the same project is finished with TIG for a clean, visible weld. The deciding factors are
              almost always material thickness, required finish, and production volume — not which process is
              inherently &ldquo;better.&rdquo;
            </p>
          </Reveal>

          <Reveal>
            <p style={{ marginTop: 'var(--space-5)' }}>
              G&nbsp;Industries runs all three processes in-house — TIG (500 Amp AC/DC), MIG (400A and 200A, multiple
              units), and ARC (200 Amp) — alongside laser welding for fine, precision joins. See{' '}
              <Link href="/machinery">Machinery &amp; Equipment</Link> for the full equipment list, or{' '}
              <Link href="/manufacturing-fabrication">Manufacturing &amp; Fabrication</Link> for how welding fits into
              the broader fabrication process.
            </p>
          </Reveal>
        </div>
      </section>

      <FAQSection items={FAQS} eyebrow="Common Questions" title="Welding processes, answered" />

      <ContactCta
        heading={<>Need a welding process <br /> matched to your job?</>}
        subcopy="Share your material, thickness, and finish requirements and the team will recommend the right process."
      />
    </>
  );
}
