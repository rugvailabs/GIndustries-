'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { ShopProduct } from '@/lib/shop/products';
import { formatPaise, describeBulkDiscounts } from '@/lib/shop/money';
import { useCart } from '@/components/shop/CartContext';
import Reveal from '@/components/Reveal';

export default function ProductGrid({ products }: { products: ShopProduct[] }) {
  return (
    <div className="product-grid reveal-group">
      {products.map((product, i) => (
        <ProductCard key={product.id} product={product} index={i} />
      ))}
    </div>
  );
}

function ProductCard({ product, index }: { product: ShopProduct; index: number }) {
  const { addItem, items } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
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

  const optionSelectors = product.options.length > 0 && (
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
  );

  const addToCartButton = (
    <button type="button" className="btn btn-gold btn-sm" onClick={handleAdd} disabled={outOfStock}>
      {outOfStock ? 'Out of stock' : justAdded ? 'Added ✓' : 'Add to Cart'}
    </button>
  );

  return (
    <>
      <Reveal className="product-card" index={index}>
        <button type="button" className="pc-image-trigger" onClick={() => setDetailsOpen(true)} aria-label={`View details for ${product.name}`}>
          <figure>
            <Image src={gallery[activeImage].src} alt={gallery[activeImage].alt} fill sizes="(max-width: 900px) 100vw, 33vw" />
          </figure>
        </button>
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
        <div className="pc-body">
          <div className="pc-tag">{product.tag}</div>
          <h3>
            <button type="button" className="pc-name-link" onClick={() => setDetailsOpen(true)}>{product.name}</button>
          </h3>
          {product.tagline && <p className="pc-tagline">{product.tagline}</p>}
          <p>{product.description}</p>
          <div className="pc-price">{formatPaise(product.price_paise, product.currency)}</div>
          {bulkDiscountLines.length > 0 && (
            <ul className="pc-bulk-hint">
              {bulkDiscountLines.map((line) => <li key={line}>{line}</li>)}
            </ul>
          )}
          {optionSelectors}
          <div className="pc-actions">
            {addToCartButton}
            <Link href="/contact#contact" className="pc-enquire">Enquire <span aria-hidden>→</span></Link>
          </div>
          <button type="button" className="pc-view-details" onClick={() => setDetailsOpen(true)}>View details <span aria-hidden>→</span></button>
        </div>
      </Reveal>

      {detailsOpen && (
        <ProductDetailsModal
          product={product}
          gallery={gallery}
          activeImage={activeImage}
          setActiveImage={setActiveImage}
          optionSelectors={optionSelectors}
          addToCartButton={addToCartButton}
          bulkDiscountLines={bulkDiscountLines}
          onClose={() => setDetailsOpen(false)}
        />
      )}
    </>
  );
}

function ProductDetailsModal({
  product,
  gallery,
  activeImage,
  setActiveImage,
  optionSelectors,
  addToCartButton,
  bulkDiscountLines,
  onClose,
}: {
  product: ShopProduct;
  gallery: { src: string; alt: string }[];
  activeImage: number;
  setActiveImage: (i: number) => void;
  optionSelectors: React.ReactNode;
  addToCartButton: React.ReactNode;
  bulkDiscountLines: string[];
  onClose: () => void;
}) {
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div className="pd-overlay" onClick={onClose}>
      <div className="pd-panel" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="pd-close" onClick={onClose} aria-label="Close">×</button>
        <div className="pd-layout">
          <div className="pd-gallery">
            <figure className="pd-main-image">
              <Image src={gallery[activeImage].src} alt={gallery[activeImage].alt} fill sizes="(max-width: 900px) 100vw, 480px" />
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
            <div className="pc-tag">{product.tag}</div>
            <h2>{product.name}</h2>
            {product.tagline && <p className="pc-tagline">{product.tagline}</p>}
            <div className="pc-price">{formatPaise(product.price_paise, product.currency)}</div>
            {bulkDiscountLines.length > 0 && (
              <ul className="pc-bulk-hint">
                {bulkDiscountLines.map((line) => <li key={line}>{line}</li>)}
              </ul>
            )}
            {optionSelectors}
            <div className="pc-actions">{addToCartButton}</div>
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
      </div>
    </div>
  );
}

