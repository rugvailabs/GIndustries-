'use client';

import { useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Script from 'next/script';
import { useCart, cartLineKey } from '@/components/shop/CartContext';
import { formatPaise, effectiveUnitPricePaise } from '@/lib/shop/money';

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => { open: () => void };
  }
}

type FormState = {
  name: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
};

const EMPTY_FORM: FormState = {
  name: '',
  email: '',
  phone: '',
  addressLine1: '',
  addressLine2: '',
  city: '',
  state: '',
  postalCode: '',
  country: 'India',
};

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotalPaise, clear } = useCart();
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scriptLoaded = useRef(false);

  const canSubmit = useMemo(() => items.length > 0 && !submitting, [items.length, submitting]);

  function update<K extends keyof FormState>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (items.length === 0) return;
    setSubmitting(true);
    setError(null);

    try {
      const createRes = await fetch('/api/shop/checkout/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: { name: form.name, email: form.email, phone: form.phone },
          address: {
            line1: form.addressLine1,
            line2: form.addressLine2,
            city: form.city,
            state: form.state,
            postalCode: form.postalCode,
            country: form.country,
          },
          items: items.map((i) => ({ productId: i.productId, quantity: i.quantity, selectedOptions: i.selectedOptions })),
        }),
      });
      const createBody = await createRes.json();
      if (!createRes.ok) throw new Error(createBody.error || 'Could not start checkout.');

      if (!scriptLoaded.current || typeof window.Razorpay === 'undefined') {
        throw new Error('Payment gateway is still loading — please try again in a moment.');
      }

      const rzp = new window.Razorpay({
        key: createBody.keyId,
        amount: createBody.amount,
        currency: createBody.currency,
        name: 'G Industries',
        description: `Order ${createBody.orderNumber}`,
        order_id: createBody.razorpayOrderId,
        prefill: { name: form.name, email: form.email, contact: form.phone },
        theme: { color: '#F3C502' },
        handler: async (response: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) => {
          try {
            const verifyRes = await fetch('/api/shop/checkout/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ orderId: createBody.orderId, ...response }),
            });
            const verifyBody = await verifyRes.json();
            if (!verifyRes.ok) throw new Error(verifyBody.error || 'Payment verification failed.');
            clear();
            router.push(`/checkout/success?order=${encodeURIComponent(createBody.orderNumber)}`);
          } catch (err) {
            setError(err instanceof Error ? err.message : 'Payment verification failed.');
            setSubmitting(false);
          }
        },
        modal: {
          ondismiss: () => setSubmitting(false),
        },
      });
      rzp.open();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setSubmitting(false);
    }
  }

  return (
    <section className="section-pad" style={{ paddingTop: 'calc(var(--space-6) + 88px)' }}>
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="afterInteractive"
        onLoad={() => {
          scriptLoaded.current = true;
        }}
      />
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">Shop</div>
          <h1 style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.75rem)', fontFamily: 'var(--font-display)', color: 'var(--navy-950)' }}>Checkout</h1>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <p>Your cart is empty.</p>
            <Link href="/products" className="btn btn-outline-dark">Browse products</Link>
          </div>
        ) : (
          <div className="cart-layout">
            <form className="checkout-form" onSubmit={handleSubmit}>
              <h2>Contact &amp; Shipping Details</h2>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="name">Full name</label>
                  <input id="name" required value={form.name} onChange={(e) => update('name', e.target.value)} />
                </div>
                <div className="form-field">
                  <label htmlFor="phone">Phone (with country code)</label>
                  <input id="phone" required placeholder="+91XXXXXXXXXX" value={form.phone} onChange={(e) => update('phone', e.target.value)} />
                </div>
              </div>
              <div className="form-field">
                <label htmlFor="email">Email</label>
                <input id="email" type="email" required value={form.email} onChange={(e) => update('email', e.target.value)} />
              </div>
              <div className="form-field">
                <label htmlFor="line1">Address line 1</label>
                <input id="line1" required value={form.addressLine1} onChange={(e) => update('addressLine1', e.target.value)} />
              </div>
              <div className="form-field">
                <label htmlFor="line2">Address line 2 (optional)</label>
                <input id="line2" value={form.addressLine2} onChange={(e) => update('addressLine2', e.target.value)} />
              </div>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="city">City</label>
                  <input id="city" required value={form.city} onChange={(e) => update('city', e.target.value)} />
                </div>
                <div className="form-field">
                  <label htmlFor="state">State</label>
                  <input id="state" required value={form.state} onChange={(e) => update('state', e.target.value)} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="postalCode">Postal code</label>
                  <input id="postalCode" required value={form.postalCode} onChange={(e) => update('postalCode', e.target.value)} />
                </div>
                <div className="form-field">
                  <label htmlFor="country">Country</label>
                  <input id="country" required value={form.country} onChange={(e) => update('country', e.target.value)} />
                </div>
              </div>

              {error && <div className="form-status form-status-error">{error}</div>}

              <button type="submit" className="btn btn-gold form-submit" disabled={!canSubmit}>
                {submitting ? 'Processing…' : `Pay ${formatPaise(subtotalPaise)}`}
              </button>
              <p className="hint">
                By placing this order you agree to our <Link href="/terms-conditions">Terms</Link>,{' '}
                <Link href="/shipping-policy">Shipping</Link>, and <Link href="/refund-policy">Refund</Link> policies.
              </p>
            </form>

            <aside className="cart-summary">
              <h2>Order Summary</h2>
              {items.map((item) => {
                const unitPrice = effectiveUnitPricePaise(item.pricePaise, item.quantity, item.bulkDiscounts ?? []);
                const discounted = unitPrice !== item.pricePaise;
                return (
                  <div key={cartLineKey(item)} className="cart-summary-row" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '0.1rem' }}>
                    <div style={{ display: 'flex', width: '100%', justifyContent: 'space-between' }}>
                      <span>{item.name} × {item.quantity}</span>
                      <strong>{formatPaise(unitPrice * item.quantity, item.currency)}</strong>
                    </div>
                    {item.selectedOptions && Object.keys(item.selectedOptions).length > 0 && (
                      <div className="hint" style={{ fontSize: '0.78rem' }}>
                        {Object.entries(item.selectedOptions).map(([k, v]) => `${k}: ${v}`).join(' · ')}
                      </div>
                    )}
                    {discounted && (
                      <div className="hint" style={{ fontSize: '0.78rem', color: '#1A7F37' }}>
                        Bulk discount applied — was {formatPaise(item.pricePaise * item.quantity, item.currency)}
                      </div>
                    )}
                  </div>
                );
              })}
              <div className="cart-summary-row cart-summary-total">
                <span>Total</span>
                <strong>{formatPaise(subtotalPaise)}</strong>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
