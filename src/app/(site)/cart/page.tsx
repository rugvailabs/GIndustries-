'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart, cartLineKey } from '@/components/shop/CartContext';
import { formatPaise, effectiveUnitPricePaise, applicableBulkDiscount } from '@/lib/shop/money';

export default function CartPage() {
  const { items, subtotalPaise, setQuantity, removeItem } = useCart();

  return (
    <section className="section-pad" style={{ paddingTop: 'calc(var(--space-6) + 88px)' }}>
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">Shop</div>
          <h1 style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.75rem)', fontFamily: 'var(--font-display)', color: 'var(--navy-950)' }}>Your Cart</h1>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <p>Your cart is empty.</p>
            <Link href="/products" className="btn btn-outline-dark">Browse products</Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items">
              {items.map((item) => {
                const tiers = item.bulkDiscounts ?? [];
                const tier = applicableBulkDiscount(item.quantity, tiers);
                const unitPrice = effectiveUnitPricePaise(item.pricePaise, item.quantity, tiers);
                return (
                  <div key={cartLineKey(item)} className="cart-row">
                    <div className="cart-row-image">
                      <Image src={item.imageUrl} alt={item.name} fill sizes="96px" />
                    </div>
                    <div className="cart-row-body">
                      <h3>{item.name}</h3>
                      {item.selectedOptions && Object.keys(item.selectedOptions).length > 0 && (
                        <div className="cart-row-options">
                          {Object.entries(item.selectedOptions).map(([k, v]) => `${k}: ${v}`).join(' · ')}
                        </div>
                      )}
                      <div className="cart-row-price">
                        {tier ? (
                          <>
                            <s>{formatPaise(item.pricePaise, item.currency)}</s> {formatPaise(unitPrice, item.currency)} each
                            <span className="cart-row-discount-badge"> {tier.percentOff}% off</span>
                          </>
                        ) : (
                          <>{formatPaise(item.pricePaise, item.currency)} each</>
                        )}
                      </div>
                    </div>
                    <div className="cart-row-qty">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() => setQuantity(item.productId, item.selectedOptions, item.quantity - 1)}
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => setQuantity(item.productId, item.selectedOptions, item.quantity + 1)}
                        disabled={item.stock !== null && item.quantity >= item.stock}
                      >
                        +
                      </button>
                    </div>
                    <div className="cart-row-total">{formatPaise(unitPrice * item.quantity, item.currency)}</div>
                    <button
                      type="button"
                      className="cart-row-remove"
                      onClick={() => {
                        if (window.confirm(`Remove ${item.name} from your cart?`)) removeItem(item.productId, item.selectedOptions);
                      }}
                      aria-label={`Remove ${item.name}`}
                    >
                      Remove
                    </button>
                  </div>
                );
              })}
            </div>

            <aside className="cart-summary">
              <h2>Order Summary</h2>
              <div className="cart-summary-row">
                <span>Subtotal</span>
                <strong>{formatPaise(subtotalPaise)}</strong>
              </div>
              <p className="hint">Shipping and taxes are confirmed during checkout.</p>
              <Link href="/checkout" className="btn btn-gold" style={{ width: '100%', justifyContent: 'center' }}>
                Proceed to Checkout
              </Link>
              <Link href="/products" style={{ display: 'block', textAlign: 'center', marginTop: 'var(--space-2)', fontSize: '0.9rem' }}>
                Continue shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
