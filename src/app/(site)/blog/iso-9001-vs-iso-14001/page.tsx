import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import ContactCta from '@/components/ContactCta';
import FAQSection from '@/components/FAQSection';
import { pageMetadata, SITE_NAME, SITE_URL } from '@/lib/seo';
import { getBlogPost } from '@/lib/blog';

const post = getBlogPost('iso-9001-vs-iso-14001')!;

export const metadata = pageMetadata({
  title: post.title,
  description:
    'ISO 9001 certifies quality management; ISO 14001 certifies environmental management. Here is what each actually covers for manufacturers.',
  path: '/blog/iso-9001-vs-iso-14001',
  image: '/images/og/quality-certifications.jpg',
  imageAlt: post.imageAlt,
});

const FAQS = [
  {
    q: 'Is ISO 9001 or ISO 14001 more important for a fabrication supplier?',
    a: 'They answer different questions, so "more important" depends on what a buyer is evaluating — ISO 9001 speaks to whether a supplier’s processes reliably produce conforming parts; ISO 14001 speaks to how that supplier manages its environmental impact. Many buyers require ISO 9001 as a baseline and treat ISO 14001 as an additional differentiator.',
  },
  {
    q: 'Can a company hold both ISO 9001 and ISO 14001 at once?',
    a: 'Yes — the two standards share a common high-level structure (Annex SL) specifically so organizations can run them as an integrated management system rather than two unrelated programs.',
  },
  {
    q: 'Is G Industries ISO 9001 certified?',
    a: 'Yes — G Industries holds ISO 9001:2015 Quality Management System certification, covering all fabrication works and the manufacture of electronic and electrical enclosures. See Quality & Certifications for the certificate number and validity date.',
  },
  {
    q: 'How often is ISO 9001 certification audited or renewed?',
    a: 'After initial certification, an accredited certification body conducts surveillance audits — typically annually — with full recertification on a roughly three-year cycle. It is an ongoing verification, not a one-time certificate.',
  },
  {
    q: 'Does ISO 9001 guarantee that every part a supplier makes is defect-free?',
    a: 'No. It certifies that the supplier has a consistent, documented process for planning, controlling, inspecting, and improving its work — not a guarantee about any single part. Product-specific requirements like dimensional tolerances or material certificates still need to be verified separately.',
  },
  {
    q: 'What is the difference between what an ISO 9001 and ISO 14001 auditor actually checks?',
    a: 'An ISO 9001 auditor checks process consistency — how work is planned, controlled, inspected, and improved. An ISO 14001 auditor checks environmental management — how the organization identifies its environmental impact, sets reduction objectives, and tracks progress against them. The audit methodology is similar; what is being verified is different.',
  },
  {
    q: 'What is Annex SL, and why does it matter for ISO certifications?',
    a: 'Annex SL is the common high-level structure every current ISO management-system standard follows — covering context of the organization, leadership, planning, support, operation, performance evaluation, and improvement — with each standard adding its own subject-specific requirements on top. It is why organizations holding multiple ISO certifications can run them as one integrated management system instead of entirely separate programs.',
  },
  {
    q: 'What does an ISO 9001 Quality Management System actually document?',
    a: 'How the organization understands customer and regulatory requirements, plans and controls the processes that meet them, manages the people and equipment those processes depend on, inspects output against requirements, and corrects non-conformances when something doesn\'t meet spec — documented deliberately and demonstrably followed, not just written down.',
  },
  {
    q: 'When were ISO 9001 and ISO 14001 first published?',
    a: 'ISO 9001 was first published internationally in 1987, building on earlier quality-management standards from defence and aerospace procurement. ISO 14001 followed in 1996. Both have been revised multiple times since, with each revision tightening requirements rather than loosening them.',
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
  mainEntityOfPage: `${SITE_URL}/blog/iso-9001-vs-iso-14001`,
};

export default function Iso9001VsIso14001Post() {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-danger -- static, server-rendered JSON-LD from our own content */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <PageHero
        image={post.image}
        imageAlt={post.imageAlt}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog' }, { label: 'ISO 9001 vs ISO 14001' }]}
        eyebrow="Resources"
        title="ISO 9001 vs ISO 14001: what's the difference for manufacturers?"
        subtitle="Two of the most common ISO certifications a fabrication partner can hold — one governs quality management, the other environmental management. Here is what each actually covers."
      />

      <section className="section-pad">
        <div className="container" style={{ maxWidth: '72ch' }}>
          <Reveal>
            <p style={{ fontSize: '1.08rem', color: 'var(--ink-soft)' }}>
              Both ISO 9001 and ISO 14001 are management-system standards published by the International Organization
              for Standardization, and both get referenced constantly in manufacturing and procurement — but they
              certify two completely different things.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>ISO 9001: Quality Management System</h2>
            <p>
              ISO 9001 certifies that an organization has a documented, consistently applied Quality Management
              System (QMS) — covering how it plans work, controls processes, inspects output, handles
              non-conformances, and drives continual improvement. For a fabrication supplier, this is what a buyer is
              relying on when they expect dimensional accuracy, on-time delivery, and consistent output across
              repeat orders, rather than quality that depends on which shift happened to run the job.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>ISO 14001: Environmental Management System</h2>
            <p>
              ISO 14001 certifies an Environmental Management System (EMS) — how an organization identifies,
              controls, and reduces the environmental impact of its operations, from waste and emissions handling to
              resource use and regulatory compliance. It does not certify product quality at all; it certifies how
              responsibly the facility producing that product is run.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>What ISO 9001 certification actually involves</h2>
            <p>
              Certification isn&apos;t a one-time paperwork exercise. An accredited third-party certification body
              audits the organization&apos;s documented QMS against the standard&apos;s requirements, checking that
              policies on the page match what actually happens on the floor — how non-conformances get recorded and
              corrected, how process changes get controlled, how customer feedback feeds back into the system. Initial
              certification is followed by surveillance audits, typically annually, with full recertification on a
              roughly three-year cycle. That ongoing audit cycle is what separates a certified QMS from an internal
              quality manual nobody outside the company has verified — a supplier can write excellent-sounding quality
              procedures privately, but ISO 9001 means an independent auditor has confirmed those procedures are both
              real and followed.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>What ISO 9001 does not certify</h2>
            <p>
              It&apos;s worth being precise about what the certification does not claim, since it is easy to
              over-read. ISO 9001 does not certify that every part a supplier makes is defect-free, that a specific
              product meets a particular performance spec, or that the supplier is the cheapest or fastest option
              available. It certifies that the supplier has a consistent, documented process for planning work,
              controlling it, catching non-conformances, and improving over time — a process-and-system claim, not a
              guarantee about any single part. A buyer still needs to verify product-specific requirements (dimensional
              tolerances, material certificates, load ratings) separately; ISO 9001 is the foundation those checks sit
              on, not a substitute for them.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>What ISO 14001 certification involves</h2>
            <p>
              The certification process for ISO 14001 mirrors ISO 9001&apos;s structure — an accredited auditor
              reviews the organization&apos;s Environmental Management System against the standard, followed by
              periodic surveillance audits and full recertification on a similar cycle. Where it differs is scope: the
              auditor is checking how the organization identifies its environmental aspects (waste streams, emissions,
              resource consumption), sets objectives to reduce its impact, and tracks progress against those
              objectives — not how consistently it produces conforming parts. A facility can run an excellent EMS and
              still have ordinary quality control, or vice versa; the two standards audit genuinely different
              operational questions.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>Why the distinction matters when choosing a supplier</h2>
            <p>
              A supplier can be excellent at one and not certified in the other — ISO 9001 without ISO 14001 is
              common among smaller fabricators, and says nothing bad about their quality processes. When evaluating a
              manufacturing partner, it helps to be specific about which claim is actually being verified: ISO 9001
              certification is independent verification of process and output consistency; it is not an
              environmental claim, and should not be read as one. A procurement team evaluating fabricators for a
              regulated or environmentally sensitive project should ask which certification is actually required for
              the contract at hand, rather than assuming either one implies the other — a supplier citing &ldquo;ISO
              certified&rdquo; without specifying which standard is a prompt to ask which one, and for what scope.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>What an ISO 9001 QMS actually documents</h2>
            <p>
              At a practical level, an ISO 9001 Quality Management System documents how an organization handles a
              handful of recurring questions: how it understands customer and regulatory requirements before taking on
              work, how it plans and controls the processes that turn those requirements into a finished product, how
              it manages the people, equipment, and infrastructure those processes depend on, how it inspects output
              against requirements, and how it investigates and corrects non-conformances when something doesn&apos;t
              meet spec. The standard doesn&apos;t prescribe exactly how to answer each of those questions — a
              fabrication shop and a software company both certified to ISO 9001 will have very different-looking
              procedures — it requires that each organization has answered them deliberately, documented the answer,
              and can demonstrate the answer is actually followed.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>They share a common structure</h2>
            <p>
              Since 2015, both standards have followed the same high-level structure (Annex SL), which is why many
              organizations run them as a single integrated management system rather than two disconnected programs
              — the overlap in documentation, internal audit, and management-review requirements makes holding both
              more efficient than pursuing them separately. Annex SL defines a common skeleton — context of the
              organization, leadership commitment, planning, support resources, operational control, performance
              evaluation, and continual improvement — that every current ISO management-system standard follows, with
              each standard then adding its own subject-specific requirements on top. In practice, that means a single
              internal audit program, a shared management-review meeting, and overlapping documentation can satisfy
              much of both standards at once, which is why organizations that hold multiple ISO certifications
              typically run them as one integrated system rather than maintaining entirely separate quality and
              environmental programs side by side.
            </p>
          </Reveal>

          <Reveal>
            <h2 style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-2)' }}>Where these standards came from</h2>
            <p>
              ISO 9001 traces back to quality-management standards developed for defence and aerospace procurement in
              the mid-20th century, formalized internationally by the ISO in 1987 and revised several times since —
              the current version, ISO 9001:2015, reflects the Annex SL restructuring and a stronger emphasis on
              risk-based thinking than earlier editions. ISO 14001 arrived later, published in 1996 in response to
              growing regulatory and market pressure for organizations to formally manage their environmental impact
              rather than treat it as an afterthought. Both have gone through multiple revisions since their first
              publication, each one tightening the standard&apos;s requirements rather than loosening them — part of
              why a current certification carries more weight than an older one against an outdated edition of the
              standard.
            </p>
          </Reveal>

          <Reveal>
            <p style={{ marginTop: 'var(--space-5)' }}>
              G&nbsp;Industries holds ISO 9001:2015 Quality Management System certification, independently verified
              and covering all fabrication works and the manufacture of electronic and electrical enclosures. See{' '}
              <Link href="/quality-certifications">Quality &amp; Certifications</Link> for the certificate number,
              validity date, and full registration details.
            </p>
          </Reveal>
        </div>
      </section>

      <FAQSection items={FAQS} eyebrow="Common Questions" title="ISO certifications, answered" />

      <ContactCta
        heading={<>Need a certified <br /> manufacturing partner?</>}
        subcopy="Share your project requirements and the team will follow up with capability and compliance details."
      />
    </>
  );
}
