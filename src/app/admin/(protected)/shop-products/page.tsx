import Link from 'next/link';
import { listAllProducts } from '@/lib/shop/products';
import { listMedia } from '@/lib/media';
import { formatPaise } from '@/lib/shop/money';
import { addProduct, toggleProductActive, removeProduct } from './actions';
import ProductOptionsEditor from '@/components/admin/ProductOptionsEditor';
import ProductGalleryEditor from '@/components/admin/ProductGalleryEditor';
import ProductFeaturesEditor from '@/components/admin/ProductFeaturesEditor';
import ProductSpecsEditor from '@/components/admin/ProductSpecsEditor';
import ProductBulkDiscountsEditor from '@/components/admin/ProductBulkDiscountsEditor';
import AdminActionForm from '@/components/admin/AdminActionForm';
import ConfirmSubmitButton from '@/components/admin/ConfirmSubmitButton';

export default async function ShopProductsPage() {
  const [products, media] = await Promise.all([listAllProducts(), listMedia()]);

  return (
    <div>
      <h1>Shop Products</h1>
      <p className="lede">Products added here appear on the public Shop page with Add to Cart and checkout.</p>

      <div className="admin-card">
        <h2 style={{ marginBottom: '0.8rem' }}>Add product</h2>
        <AdminActionForm
          action={addProduct}
          successMessage="Added — the form below has been cleared for the next product."
          resetOnSuccess
        >
          <div className="admin-field">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" type="text" required />
          </div>
          <div className="admin-field">
            <label htmlFor="tag">Category tag</label>
            <input id="tag" name="tag" type="text" placeholder="e.g. BESS Container" />
          </div>
          <div className="admin-field">
            <label htmlFor="tagline">Tagline</label>
            <input id="tagline" name="tagline" type="text" placeholder="e.g. Lift smarter. Move easier." />
            <span className="hint">Short punchy line shown with the product name.</span>
          </div>
          <div className="admin-field">
            <label htmlFor="description">Short description</label>
            <textarea id="description" name="description" />
            <span className="hint">Shown on the product card in the Shop grid.</span>
          </div>
          <div className="admin-field">
            <label htmlFor="long_description">Full description</label>
            <textarea id="long_description" name="long_description" rows={6} />
            <span className="hint">Shown when a shopper opens the product for full details.</span>
          </div>
          <div className="admin-field">
            <label htmlFor="price">Price (₹)</label>
            <input id="price" name="price" type="number" min="0" step="0.01" required />
          </div>
          <div className="admin-field">
            <label htmlFor="stock">Stock (leave blank for unlimited)</label>
            <input id="stock" name="stock" type="number" min="0" step="1" />
          </div>
          <div className="admin-field">
            <label htmlFor="sort_order">Sort order (lower shows first)</label>
            <input id="sort_order" name="sort_order" type="number" step="1" defaultValue={0} />
          </div>
          <div className="admin-field">
            <label htmlFor="image_file">Upload image</label>
            <input id="image_file" name="image_file" type="file" accept="image/*" />
            <span className="hint">Or pick an existing media library image below instead.</span>
          </div>
          <div className="admin-field">
            <label htmlFor="image_select">Existing media</label>
            <select id="image_select" name="image_select" defaultValue="">
              <option value="">— none —</option>
              {media.map((m) => (
                <option key={m.id} value={m.url}>{m.filename}</option>
              ))}
            </select>
          </div>
          <div className="admin-field">
            <label htmlFor="image_alt">Image alt text</label>
            <input id="image_alt" name="image_alt" type="text" />
          </div>
          <ProductGalleryEditor mediaOptions={media} />
          <ProductOptionsEditor />
          <ProductFeaturesEditor />
          <ProductSpecsEditor />
          <ProductBulkDiscountsEditor />
          <button type="submit" className="admin-btn admin-btn-primary">Add product</button>
        </AdminActionForm>
      </div>

      <div className="admin-card">
        <h2 style={{ marginBottom: '0.8rem' }}>All products ({products.length})</h2>
        {products.length === 0 ? (
          <p>No products yet — add one above.</p>
        ) : (
          <div className="admin-table-scroll">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id}>
                    <td>
                      {p.image_url && (
                        // eslint-disable-next-line @next/next/no-img-element -- plain admin thumbnail, not a layout-managed image
                        <img src={p.image_url} alt={p.image_alt} style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 4 }} />
                      )}
                    </td>
                    <td>{p.name}</td>
                    <td>{formatPaise(p.price_paise, p.currency)}</td>
                    <td>{p.stock === null ? 'Unlimited' : p.stock}</td>
                    <td>{p.active ? 'Active' : 'Hidden'}</td>
                    <td>
                      <div className="admin-list-actions">
                        <Link href={`/admin/shop-products/${p.id}`} className="admin-btn admin-btn-sm">Edit</Link>
                        <AdminActionForm action={toggleProductActive} successMessage={p.active ? 'Hidden.' : 'Shown.'} compact>
                          <input type="hidden" name="id" value={p.id} />
                          <input type="hidden" name="nextActive" value={(!p.active).toString()} />
                          <ConfirmSubmitButton
                            className="admin-btn admin-btn-sm"
                            confirmMessage={p.active ? `Hide "${p.name}" from the Shop page?` : `Show "${p.name}" on the Shop page?`}
                          >
                            {p.active ? 'Hide' : 'Show'}
                          </ConfirmSubmitButton>
                        </AdminActionForm>
                        <AdminActionForm action={removeProduct} successMessage="Deleted." compact>
                          <input type="hidden" name="id" value={p.id} />
                          <ConfirmSubmitButton
                            className="admin-btn admin-btn-sm admin-btn-danger"
                            confirmMessage={`Delete "${p.name}"? This can't be undone.`}
                          >
                            Delete
                          </ConfirmSubmitButton>
                        </AdminActionForm>
                      </div>
                    </td>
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
