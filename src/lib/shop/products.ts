import { query, queryOne } from '@/lib/db';
import type { BulkDiscountTier } from './money';

export type { BulkDiscountTier };
export type ProductOption = { name: string; values: string[] };
export type ProductImage = { src: string; alt: string };
export type ProductSpec = { label: string; value: string };

export type ShopProduct = {
  id: number;
  slug: string;
  name: string;
  tag: string;
  tagline: string;
  description: string;
  long_description: string;
  image_url: string;
  image_alt: string;
  price_paise: number;
  currency: string;
  stock: number | null;
  active: boolean;
  sort_order: number;
  options: ProductOption[];
  images: ProductImage[];
  key_features: string[];
  specifications: ProductSpec[];
  bulk_discounts: BulkDiscountTier[];
  created_at: string;
  updated_at: string;
};

export async function listActiveProducts(): Promise<ShopProduct[]> {
  return query<ShopProduct>('SELECT * FROM shop_products WHERE active = true ORDER BY sort_order ASC, created_at ASC');
}

export async function listAllProducts(): Promise<ShopProduct[]> {
  return query<ShopProduct>('SELECT * FROM shop_products ORDER BY sort_order ASC, created_at ASC');
}

export async function getProductById(id: number): Promise<ShopProduct | null> {
  return queryOne<ShopProduct>('SELECT * FROM shop_products WHERE id = $1', [id]);
}

export async function getProductBySlug(slug: string): Promise<ShopProduct | null> {
  return queryOne<ShopProduct>('SELECT * FROM shop_products WHERE slug = $1 AND active = true', [slug]);
}

export async function getProductsByIds(ids: number[]): Promise<ShopProduct[]> {
  if (ids.length === 0) return [];
  return query<ShopProduct>('SELECT * FROM shop_products WHERE id = ANY($1::int[])', [ids]);
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

type ProductInput = {
  name: string;
  tag: string;
  tagline: string;
  description: string;
  long_description: string;
  image_url: string;
  image_alt: string;
  price_paise: number;
  stock: number | null;
  sort_order: number;
  options: ProductOption[];
  images: ProductImage[];
  key_features: string[];
  specifications: ProductSpec[];
  bulk_discounts: BulkDiscountTier[];
};

export async function createProduct(input: ProductInput): Promise<ShopProduct> {
  const baseSlug = slugify(input.name) || 'product';
  let slug = baseSlug;
  let suffix = 1;
  while (await queryOne('SELECT 1 FROM shop_products WHERE slug = $1', [slug])) {
    suffix += 1;
    slug = `${baseSlug}-${suffix}`;
  }
  const row = await queryOne<ShopProduct>(
    `INSERT INTO shop_products
       (slug, name, tag, tagline, description, long_description, image_url, image_alt, price_paise, stock, sort_order, options, images, key_features, specifications, bulk_discounts)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12::jsonb, $13::jsonb, $14::jsonb, $15::jsonb, $16::jsonb)
     RETURNING *`,
    [
      slug,
      input.name,
      input.tag,
      input.tagline,
      input.description,
      input.long_description,
      input.image_url,
      input.image_alt,
      input.price_paise,
      input.stock,
      input.sort_order,
      JSON.stringify(input.options),
      JSON.stringify(input.images),
      JSON.stringify(input.key_features),
      JSON.stringify(input.specifications),
      JSON.stringify(input.bulk_discounts),
    ],
  );
  if (!row) throw new Error('Failed to create product');
  return row;
}

export async function updateProduct(id: number, input: ProductInput): Promise<void> {
  await query(
    `UPDATE shop_products
     SET name = $2, tag = $3, tagline = $4, description = $5, long_description = $6, image_url = $7, image_alt = $8,
         price_paise = $9, stock = $10, sort_order = $11, options = $12::jsonb, images = $13::jsonb,
         key_features = $14::jsonb, specifications = $15::jsonb, bulk_discounts = $16::jsonb, updated_at = now()
     WHERE id = $1`,
    [
      id,
      input.name,
      input.tag,
      input.tagline,
      input.description,
      input.long_description,
      input.image_url,
      input.image_alt,
      input.price_paise,
      input.stock,
      input.sort_order,
      JSON.stringify(input.options),
      JSON.stringify(input.images),
      JSON.stringify(input.key_features),
      JSON.stringify(input.specifications),
      JSON.stringify(input.bulk_discounts),
    ],
  );
}

export async function setProductActive(id: number, active: boolean): Promise<void> {
  await query('UPDATE shop_products SET active = $2, updated_at = now() WHERE id = $1', [id, active]);
}

export async function deleteProduct(id: number): Promise<void> {
  await query('DELETE FROM shop_products WHERE id = $1', [id]);
}

/** Decrements stock for products that track it (stock IS NOT NULL); unlimited-stock products are skipped. */
export async function decrementStock(productId: number, quantity: number): Promise<void> {
  await query('UPDATE shop_products SET stock = stock - $2 WHERE id = $1 AND stock IS NOT NULL', [productId, quantity]);
}
