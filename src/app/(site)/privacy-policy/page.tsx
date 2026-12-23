import LegalPageLayout from '@/components/LegalPageLayout';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Privacy Policy',
  description: 'How G Industries collects, uses, and protects your personal information when you contact us or order through the Shop.',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout eyebrow="Legal" title="Privacy Policy" effectiveDate="December 23, 2026">
      <p>
        G Industries (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) operates gindustries.co.in. This policy explains
        what personal information we collect, why, and how it&apos;s handled when you contact us, request a quote, or
        place an order through our Shop.
      </p>

      <h2>1. Information we collect</h2>
      <ul>
        <li>Contact details you submit via the Contact form or Shop checkout — name, email, phone number, and shipping address.</li>
        <li>Project details you share when requesting a custom fabrication quote.</li>
        <li>Order details — items purchased, order value, and payment status (we never see or store your card, UPI, or bank details — these are handled entirely by Razorpay, our payment processor).</li>
      </ul>
      <p>
        We do not use advertising trackers, analytics cookies, or third-party marketing pixels on this site.
      </p>

      <h2>2. How we use your information</h2>
      <ul>
        <li>To process and fulfill Shop orders, including shipping and delivery.</li>
        <li>To send order confirmations and updates via email and WhatsApp.</li>
        <li>To respond to quote requests and project enquiries.</li>
        <li>To meet our legal, tax, and accounting obligations as a GST-registered business.</li>
      </ul>

      <h2>3. Who we share information with</h2>
      <ul>
        <li><strong>Razorpay</strong> — processes your payment. Razorpay is PCI-DSS compliant; we never receive your full card or bank details.</li>
        <li><strong>Courier partners</strong> — receive your name, phone number, and shipping address to deliver Shop orders.</li>
        <li><strong>WhatsApp Business</strong> — used to send order confirmations to the phone number you provide at checkout.</li>
      </ul>
      <p>We do not sell or rent your personal information to any third party.</p>

      <h2>4. Data security</h2>
      <p>
        We take reasonable technical and organizational measures to protect the information you share with us.
        No method of transmission over the internet is completely secure, but we work to protect your data using
        industry-standard practices.
      </p>

      <h2>5. Your rights</h2>
      <p>
        You can ask us to access, correct, or delete the personal information we hold about you by emailing{' '}
        <a href="mailto:mvskiran@gindustries.co.in">mvskiran@gindustries.co.in</a>. We&apos;ll respond within a
        reasonable time, subject to any records we&apos;re legally required to keep (e.g. GST invoices).
      </p>

      <h2>6. Children&apos;s privacy</h2>
      <p>This site and our products are intended for businesses and adults; we do not knowingly collect information from children.</p>

      <h2>7. Changes to this policy</h2>
      <p>
        We may update this policy from time to time. Changes take effect when posted on this page, with the
        effective date above updated accordingly.
      </p>

      <h2>8. Contact</h2>
      <p>
        G Industries, Gandi Maisamma, Dundigal, Hyderabad, Telangana 500043, India.<br />
        Email: <a href="mailto:mvskiran@gindustries.co.in">mvskiran@gindustries.co.in</a> · Phone:{' '}
        <a href="tel:+918977650585">+91 89776 50585</a>
      </p>
    </LegalPageLayout>
  );
}
