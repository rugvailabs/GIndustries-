import LegalPageLayout from '@/components/LegalPageLayout';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Shipping Policy',
  description: 'Shipping coverage, charges, and delivery timelines for orders placed through the G Industries Shop.',
  path: '/shipping-policy',
});

export default function ShippingPolicyPage() {
  return (
    <LegalPageLayout eyebrow="Legal" title="Shipping Policy" effectiveDate="December 23, 2026">
      <h2>1. Where we ship</h2>
      <p>We ship Shop orders pan-India via courier.</p>

      <h2>2. Shipping charges</h2>
      <p>
        The price shown at checkout already includes standard shipping within India — there&apos;s no separate
        shipping charge added at payment.
      </p>

      <h2>3. Delivery timelines</h2>
      <p>
        Orders are typically delivered within 5–10 business days of dispatch, depending on your location and
        courier serviceability. You&apos;ll receive dispatch and tracking details by email and WhatsApp once your
        order ships.
      </p>

      <h2>4. Delays</h2>
      <p>
        Occasionally, delivery can be delayed by factors outside our control — courier network issues, weather, or
        remote-area serviceability. We&apos;ll keep you updated if we&apos;re notified of a significant delay.
      </p>

      <h2>5. Questions about your order</h2>
      <p>
        If your order hasn&apos;t arrived within the expected window, contact us with your order number and we&apos;ll
        follow up with the courier on your behalf.
      </p>
    </LegalPageLayout>
  );
}
