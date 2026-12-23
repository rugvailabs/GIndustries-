'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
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
  const router = useRouter();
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
    <Reveal className="product-card" index={index} onClick={() => router.push(`/products/${product.slug}`)}>
      <figure className="pc-image-trigger">
        <Image src={gallery[activeImage].src} alt={gallery[activeImage].alt} fill sizes="(max-width: 900px) 100vw, 33vw" />
      </figure>
      {gallery.length > 1 && (
        <div className="pc-thumbs" onClick={(e) => e.stopPropagation()}>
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
        <h3 className="pc-name-link">{product.name}</h3>
        {product.tagline && <p className="pc-tagline">{product.tagline}</p>}
        <p>{product.description}</p>
        <div className="pc-price">{formatPaise(product.price_paise, product.currency)}</div>
        {bulkDiscountLines.length > 0 && (
          <ul className="pc-bulk-hint">
            {bulkDiscountLines.map((line) => <li key={line}>{line}</li>)}
          </ul>
        )}
        {optionSelectors && <div onClick={(e) => e.stopPropagation()}>{optionSelectors}</div>}
        <div className="pc-links-row">
          <Link href={`/products/${product.slug}`} className="pc-view-details" onClick={(e) => e.stopPropagation()}>View details <span aria-hidden>→</span></Link>
          <Link href="/contact#contact" className="pc-enquire" onClick={(e) => e.stopPropagation()}>Enquire <span aria-hidden>→</span></Link>
        </div>
        <div className="pc-actions" onClick={(e) => e.stopPropagation()}>
          {addToCartButton}
        </div>
      </div>
    </Reveal>
  );
}

