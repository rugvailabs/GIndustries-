import LegalPageLayout from '@/components/LegalPageLayout';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Refund & Cancellation Policy',
  description: 'Return window, unboxing-video requirement, and refund process for orders placed through the G Industries Shop.',
  path: '/refund-policy',
});

export default function RefundPolicyPage() {
  return (
    <LegalPageLayout eyebrow="Legal" title="Refund & Cancellation Policy" effectiveDate="December 23, 2026">
      <h2>1. Return window</h2>
      <p>
        You can request a return within 7 days of delivery. To be eligible, the product must be unused, in its
        original packaging, and accompanied by an unboxing video — see below.
      </p>

      <h2>2. Unboxing video requirement</h2>
      <p>
        We only accept returns when a clear, unedited video of you opening the package for the first time is
        provided as proof of the product&apos;s condition on arrival. This protects both you and us in case of
        damage, missing parts, or a wrong item — without an unboxing video, we&apos;re unable to process a return.
      </p>

      <h2>3. Items that can&apos;t be returned</h2>
      <ul>
        <li>Products damaged due to misuse after delivery.</li>
        <li>Returns requested without an unboxing video.</li>
        <li>Returns requested after the 7-day window has passed.</li>
      </ul>

      <h2>4. Cancellations</h2>
      <p>
        You can cancel an order for a full refund any time before it&apos;s dispatched — contact us with your order
        number as soon as possible. Once an order has shipped, it follows the return process above instead.
      </p>

      <h2>5. Refund process</h2>
      <p>
        Once we receive and inspect your returned item (and confirm the unboxing video shows the product&apos;s
        original condition), we&apos;ll initiate your refund to the original payment method via Razorpay. Refunds
        typically reflect in your account within 5–7 business days, depending on your bank.
      </p>

      <h2>6. How to request a return or refund</h2>
      <p>
        Email <a href="mailto:mvskiran@gindustries.co.in">mvskiran@gindustries.co.in</a> or call{' '}
        <a href="tel:+918977650585">+91 89776 50585</a> with your order number and unboxing video, and we&apos;ll
        guide you through the next steps.
      </p>
    </LegalPageLayout>
  );
}
