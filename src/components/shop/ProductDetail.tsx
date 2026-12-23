'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { ShopProduct } from '@/lib/shop/products';
import { formatPaise, describeBulkDiscounts } from '@/lib/shop/money';
import { useCart } from '@/components/shop/CartContext';

/** Gallery + options + add-to-cart + specs for one product — shared by the product page. */
export default function ProductDetail({ product }: { product: ShopProduct }) {
  const { addItem, items } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(() =>
    Object.fromEntries(product.options.map((o) => [o.name, o.values[0] ?? ''])),
  );
  const gallery = [{ src: product.image_url, alt: product.image_alt }, ...product.images];
  const [activeImage, setActiveImage] = useState(0);
  const bulkDiscountLines = describeBulkDiscounts(product.bulk_discounts);

  const inCart = items
    .filter((i) => i.productId === product.id)
    .reduce((sum, i) => sum + i.quantity, 0);
  const outOfStock = product.stock !== null && product.stock <= inCart;

  function handleAdd() {
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        imageUrl: product.image_url,
        pricePaise: product.price_paise,
        currency: product.currency,
        stock: product.stock,
        selectedOptions: product.options.length > 0 ? selectedOptions : undefined,
        bulkDiscounts: product.bulk_discounts.length > 0 ? product.bulk_discounts : undefined,
      },
      1,
    );
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  }

  return (
    <div className="pd-layout">
      <div className="pd-gallery">
        <figure className="pd-main-image">
          <Image src={gallery[activeImage].src} alt={gallery[activeImage].alt} fill sizes="(max-width: 900px) 100vw, 480px" priority />
        </figure>
        {gallery.length > 1 && (
          <div className="pc-thumbs">
            {gallery.map((img, i) => (
              <button
                type="button"
                key={i}
                className={`pc-thumb${i === activeImage ? ' is-active' : ''}`}
                onClick={() => setActiveImage(i)}
                aria-label={`Show image ${i + 1} of ${product.name}`}
                aria-current={i === activeImage}
              >
                <Image src={img.src} alt={img.alt} fill sizes="48px" />
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="pd-info">
        <div className="pc-price">{formatPaise(product.price_paise, product.currency)}</div>
        {bulkDiscountLines.length > 0 && (
          <ul className="pc-bulk-hint">
            {bulkDiscountLines.map((line) => <li key={line}>{line}</li>)}
          </ul>
        )}
        {product.options.length > 0 && (
          <div className="pc-options">
            {product.options.map((option) => (
              <div className="pc-option" key={option.name}>
                <label htmlFor={`option-${product.id}-${option.name}`}>{option.name}</label>
                <select
                  id={`option-${product.id}-${option.name}`}
                  value={selectedOptions[option.name] ?? ''}
                  onChange={(e) => setSelectedOptions((prev) => ({ ...prev, [option.name]: e.target.value }))}
                >
                  {option.values.map((value) => (
                    <option key={value} value={value}>{value}</option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        )}
        <div className="pc-actions">
          <button type="button" className="btn btn-gold btn-sm" onClick={handleAdd} disabled={outOfStock}>
            {outOfStock ? 'Out of stock' : justAdded ? 'Added ✓' : 'Add to Cart'}
          </button>
        </div>
        {product.long_description && <p className="pd-long-description">{product.long_description}</p>}
        {product.key_features.length > 0 && (
          <div className="pd-section">
            <h4>Key features</h4>
            <ul className="pd-features">
              {product.key_features.map((feature, i) => <li key={i}>{feature}</li>)}
            </ul>
          </div>
        )}
        {product.specifications.length > 0 && (
          <div className="pd-section">
            <h4>Specifications</h4>
            <table className="pd-specs">
              <tbody>
                {product.specifications.map((spec, i) => (
                  <tr key={i}>
                    <th>{spec.label}</th>
                    <td>{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
