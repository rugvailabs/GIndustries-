import { query, queryOne } from '@/lib/db';

export type ProductOption = { name: string; values: string[] };
export type ProductImage = { src: string; alt: string };

export type ShopProduct = {
  id: number;
  slug: string;
  name: string;
  tag: string;
  description: string;
  image_url: string;
  image_alt: string;
  price_paise: number;
  currency: string;
  stock: number | null;
  active: boolean;
  sort_order: number;
  options: ProductOption[];
  images: ProductImage[];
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

export async function createProduct(input: {
  name: string;
  tag: string;
  description: string;
  image_url: string;
  image_alt: string;
  price_paise: number;
  stock: number | null;
  sort_order: number;
  options: ProductOption[];
  images: ProductImage[];
}): Promise<ShopProduct> {
  const baseSlug = slugify(input.name) || 'product';
  let slug = baseSlug;
  let suffix = 1;
  while (await queryOne('SELECT 1 FROM shop_products WHERE slug = $1', [slug])) {
    suffix += 1;
    slug = `${baseSlug}-${suffix}`;
  }
  const row = await queryOne<ShopProduct>(
    `INSERT INTO shop_products (slug, name, tag, description, image_url, image_alt, price_paise, stock, sort_order, options, images)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10::jsonb, $11::jsonb)
     RETURNING *`,
    [slug, input.name, input.tag, input.description, input.image_url, input.image_alt, input.price_paise, input.stock, input.sort_order, JSON.stringify(input.options), JSON.stringify(input.images)],
  );
  if (!row) throw new Error('Failed to create product');
  return row;
}

export async function updateProduct(
  id: number,
  input: {
    name: string;
    tag: string;
    description: string;
    image_url: string;
    image_alt: string;
    price_paise: number;
    stock: number | null;
    sort_order: number;
    options: ProductOption[];
    images: ProductImage[];
  },
): Promise<void> {
  await query(
    `UPDATE shop_products
     SET name = $2, tag = $3, description = $4, image_url = $5, image_alt = $6, price_paise = $7, stock = $8, sort_order = $9, options = $10::jsonb, images = $11::jsonb, updated_at = now()
     WHERE id = $1`,
    [id, input.name, input.tag, input.description, input.image_url, input.image_alt, input.price_paise, input.stock, input.sort_order, JSON.stringify(input.options), JSON.stringify(input.images)],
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
