import Link from 'next/link';

export default function LegalPageLayout({
  eyebrow,
  title,
  effectiveDate,
  children,
}: {
  eyebrow: string;
  title: string;
  effectiveDate: string;
  children: React.ReactNode;
}) {
  return (
    <section className="section-pad" style={{ paddingTop: 'calc(var(--space-6) + 88px)' }}>
      <div className="container" style={{ maxWidth: '72ch' }}>
        <div className="section-head">
          <div className="eyebrow">{eyebrow}</div>
          <h1 style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.75rem)', fontFamily: 'var(--font-display)', color: 'var(--navy-950)' }}>{title}</h1>
          <p style={{ color: 'var(--ink-soft)' }}>Effective date: {effectiveDate}</p>
        </div>
        <div className="legal-body">{children}</div>
        <p style={{ marginTop: 'var(--space-5)' }}>
          Questions about this policy? <Link href="/contact">Contact us</Link> or email{' '}
          <a href="mailto:mvskiran@gindustries.co.in">mvskiran@gindustries.co.in</a>.
        </p>
      </div>
    </section>
  );
}
