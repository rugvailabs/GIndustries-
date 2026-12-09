'use server';

import { revalidatePath } from 'next/cache';
import { auth } from '@/auth';
import { uploadImage } from '@/lib/cloudinary';
import { createProduct, updateProduct, setProductActive, deleteProduct, type ProductOption, type ProductImage } from '@/lib/shop/products';
import { rupeesToPaise } from '@/lib/shop/money';

async function resolveImage(formData: FormData, fallbackUrl: string): Promise<string> {
  const file = formData.get('image_file');
  if (file instanceof File && file.size > 0) {
    const buffer = Buffer.from(await file.arrayBuffer());
    const result = await uploadImage(buffer, file.name);
    return result.secure_url;
  }
  const picked = String(formData.get('image_select') ?? '').trim();
  if (picked) return picked;
  return fallbackUrl;
}

function parseOptions(formData: FormData): ProductOption[] {
  const names = formData.getAll('option_name').map((v) => String(v).trim());
  const valuesRaw = formData.getAll('option_values').map((v) => String(v));
  const options: ProductOption[] = [];
  for (let i = 0; i < names.length; i++) {
    const name = names[i];
    if (!name) continue;
    const values = Array.from(
      new Set(
        (valuesRaw[i] ?? '')
          .split(',')
          .map((v) => v.trim())
          .filter(Boolean),
      ),
    );
    if (values.length === 0) continue;
    options.push({ name, values });
  }
  return options;
}

function parseGallery(formData: FormData): ProductImage[] {
  const srcs = formData.getAll('gallery_src').map((v) => String(v).trim());
  const alts = formData.getAll('gallery_alt').map((v) => String(v).trim());
  const images: ProductImage[] = [];
  for (let i = 0; i < srcs.length; i++) {
    const src = srcs[i];
    if (!src) continue;
    images.push({ src, alt: alts[i] ?? '' });
  }
  return images;
}

function parseProductFields(formData: FormData) {
  const name = String(formData.get('name') ?? '').trim();
  const tag = String(formData.get('tag') ?? '').trim();
  const description = String(formData.get('description') ?? '').trim();
  const image_alt = String(formData.get('image_alt') ?? '').trim();
  const priceRupees = Number(formData.get('price') ?? 0);
  const stockRaw = String(formData.get('stock') ?? '').trim();
  const sort_order = Number(formData.get('sort_order') ?? 0) || 0;

  if (!name) throw new Error('Product name is required');
  if (!Number.isFinite(priceRupees) || priceRupees < 0) throw new Error('Price must be a positive number');

  return {
    name,
    tag,
    description,
    image_alt,
    price_paise: rupeesToPaise(priceRupees),
    stock: stockRaw === '' ? null : Math.max(0, Math.trunc(Number(stockRaw))),
    sort_order,
    options: parseOptions(formData),
    images: parseGallery(formData),
  };
}

export async function addProduct(formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error('Not authenticated');

  const fields = parseProductFields(formData);
  const image_url = await resolveImage(formData, '');
  if (!image_url) throw new Error('An image is required — upload one or pick from the media library');

  await createProduct({ ...fields, image_url });
  revalidatePath('/admin/shop-products');
  revalidatePath('/products');
}

export async function editProduct(formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error('Not authenticated');

  const id = Number(formData.get('id'));
  const fields = parseProductFields(formData);
  const currentImageUrl = String(formData.get('current_image_url') ?? '');
  const image_url = await resolveImage(formData, currentImageUrl);

  await updateProduct(id, { ...fields, image_url });
  revalidatePath('/admin/shop-products');
  revalidatePath('/products');
}

export async function toggleProductActive(formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error('Not authenticated');

  const id = Number(formData.get('id'));
  const nextActive = formData.get('nextActive') === 'true';
  await setProductActive(id, nextActive);
  revalidatePath('/admin/shop-products');
  revalidatePath('/products');
}

export async function removeProduct(formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error('Not authenticated');

  const id = Number(formData.get('id'));
  await deleteProduct(id);
  revalidatePath('/admin/shop-products');
  revalidatePath('/products');
}
