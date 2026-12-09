import { notFound } from 'next/navigation';
import { getProductById } from '@/lib/shop/products';
import { listMedia } from '@/lib/media';
import { paiseToRupees } from '@/lib/shop/money';
import { editProduct } from '../actions';
import ProductOptionsEditor from '@/components/admin/ProductOptionsEditor';
import ProductGalleryEditor from '@/components/admin/ProductGalleryEditor';

export default async function EditShopProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProductById(Number(id));
  if (!product) notFound();

  const media = await listMedia();

  return (
    <div>
      <h1>Edit product</h1>
      <p className="lede">{product.name}</p>

      <div className="admin-card">
        <form action={editProduct}>
          <input type="hidden" name="id" value={product.id} />
          <input type="hidden" name="current_image_url" value={product.image_url} />
          <div className="admin-field">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" type="text" defaultValue={product.name} required />
          </div>
          <div className="admin-field">
            <label htmlFor="tag">Category tag</label>
            <input id="tag" name="tag" type="text" defaultValue={product.tag} />
          </div>
          <div className="admin-field">
            <label htmlFor="description">Description</label>
            <textarea id="description" name="description" defaultValue={product.description} />
          </div>
          <div className="admin-field">
            <label htmlFor="price">Price (₹)</label>
            <input id="price" name="price" type="number" min="0" step="0.01" defaultValue={paiseToRupees(product.price_paise)} required />
          </div>
          <div className="admin-field">
            <label htmlFor="stock">Stock (leave blank for unlimited)</label>
            <input id="stock" name="stock" type="number" min="0" step="1" defaultValue={product.stock ?? ''} />
          </div>
          <div className="admin-field">
            <label htmlFor="sort_order">Sort order (lower shows first)</label>
            <input id="sort_order" name="sort_order" type="number" step="1" defaultValue={product.sort_order} />
          </div>
          {product.image_url && (
            // eslint-disable-next-line @next/next/no-img-element -- live preview of the current product image
            <img src={product.image_url} alt={product.image_alt} style={{ width: 120, height: 120, objectFit: 'cover', borderRadius: 4, marginBottom: '0.8rem' }} />
          )}
          <div className="admin-field">
            <label htmlFor="image_file">Replace image (upload)</label>
            <input id="image_file" name="image_file" type="file" accept="image/*" />
          </div>
          <div className="admin-field">
            <label htmlFor="image_select">Or pick existing media</label>
            <select id="image_select" name="image_select" defaultValue="">
              <option value="">— keep current —</option>
              {media.map((m) => (
                <option key={m.id} value={m.url}>{m.filename}</option>
              ))}
            </select>
          </div>
          <div className="admin-field">
            <label htmlFor="image_alt">Image alt text</label>
            <input id="image_alt" name="image_alt" type="text" defaultValue={product.image_alt} />
          </div>
          <ProductGalleryEditor initial={product.images} mediaOptions={media} />
          <ProductOptionsEditor initial={product.options} />
          <button type="submit" className="admin-btn admin-btn-primary">Save changes</button>
        </form>
      </div>
    </div>
  );
}
