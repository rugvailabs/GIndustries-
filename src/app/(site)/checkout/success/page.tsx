import Link from 'next/link';
import { IconCheckCircle } from '@/components/icons';

export default async function CheckoutSuccessPage({ searchParams }: { searchParams: Promise<{ order?: string }> }) {
  const { order } = await searchParams;

  return (
    <section className="section-pad" style={{ paddingTop: 'calc(var(--space-6) + 88px)' }}>
      <div className="container">
        <div className="checkout-success">
          <div className="icon" style={{ color: 'var(--gold-dim)', width: 56, height: 56, margin: '0 auto var(--space-3)' }}>
            <IconCheckCircle />
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', color: 'var(--navy-950)', fontSize: 'clamp(1.9rem, 3.2vw, 2.4rem)' }}>
            Order placed successfully
          </h1>
          {order && <p className="order-number">Order number: <strong>{order}</strong></p>}
          <p>A confirmation has been sent to your email and WhatsApp. Our team will follow up with shipping details shortly.</p>
          <Link href="/products" className="btn btn-outline-dark" style={{ marginTop: 'var(--space-3)' }}>
            Continue shopping
          </Link>
        </div>
      </div>
    </section>
  );
}
