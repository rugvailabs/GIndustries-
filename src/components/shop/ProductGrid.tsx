'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { ShopProduct } from '@/lib/shop/products';
import { formatPaise } from '@/lib/shop/money';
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

  const inCart = items.find((i) => i.productId === product.id)?.quantity ?? 0;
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
      },
      1,
    );
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  }

  return (
    <Reveal className="product-card" index={index}>
      <figure>
        <Image src={product.image_url} alt={product.image_alt} fill sizes="(max-width: 900px) 100vw, 33vw" />
      </figure>
      <div className="pc-body">
        <div className="pc-tag">{product.tag}</div>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="pc-price">{formatPaise(product.price_paise, product.currency)}</div>
        <div className="pc-actions">
          <button type="button" className="btn btn-gold btn-sm" onClick={handleAdd} disabled={outOfStock}>
            {outOfStock ? 'Out of stock' : justAdded ? 'Added ✓' : 'Add to Cart'}
          </button>
          <Link href="/contact#contact" className="pc-enquire">Enquire <span aria-hidden>→</span></Link>
        </div>
      </div>
    </Reveal>
  );
}
