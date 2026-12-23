import LegalPageLayout from '@/components/LegalPageLayout';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Terms & Conditions',
  description: 'The terms that govern use of gindustries.co.in and orders placed through the G Industries Shop.',
  path: '/terms-conditions',
});

export default function TermsConditionsPage() {
  return (
    <LegalPageLayout eyebrow="Legal" title="Terms & Conditions" effectiveDate="December 23, 2026">
      <p>
        These terms govern your use of gindustries.co.in and any order placed through our Shop. By using this site
        or placing an order, you agree to these terms.
      </p>

      <h2>1. About G Industries</h2>
      <p>
        G Industries is a proprietorship manufacturing enterprise registered in Telangana, India — GST Registration
        No. 36CIXPM4532Q1Z8, Udyam Registration No. UDYAM-TS-20-0052717 — operating from Gandi Maisamma, Dundigal,
        Hyderabad, Telangana 500043.
      </p>

      <h2>2. Products and services</h2>
      <p>
        We offer standard products for direct order through the Shop, alongside custom fabrication, engineering
        design, and manufacturing services engaged separately by project enquiry. Product images are representative;
        minor variations in finish or color may occur.
      </p>

      <h2>3. Orders and payment</h2>
      <p>
        Shop orders are processed in Indian Rupees (INR) and paid for online via Razorpay at checkout. An order is
        confirmed once payment is successfully processed; you&apos;ll receive a confirmation by email and WhatsApp.
        Listed prices include standard shipping within India unless stated otherwise on the product page.
      </p>

      <h2>4. Intellectual property</h2>
      <p>
        All content on this site — text, images, logos, and designs — is owned by G Industries or used with
        permission, and may not be reproduced without our written consent.
      </p>

      <h2>5. Limitation of liability</h2>
      <p>
        To the extent permitted by law, G Industries is not liable for indirect or consequential losses arising
        from use of this site or delays outside our reasonable control (including courier delays). Nothing in
        these terms limits any liability that cannot be excluded under Indian law.
      </p>

      <h2>6. Governing law</h2>
      <p>
        These terms are governed by the laws of India, and any dispute is subject to the exclusive jurisdiction of
        the courts in Hyderabad, Telangana.
      </p>

      <h2>7. Changes to these terms</h2>
      <p>We may update these terms from time to time; changes take effect when posted on this page.</p>

      <h2>8. Contact</h2>
      <p>
        Email: <a href="mailto:mvskiran@gindustries.co.in">mvskiran@gindustries.co.in</a> · Phone:{' '}
        <a href="tel:+918977650585">+91 89776 50585</a>
      </p>
    </LegalPageLayout>
  );
}
