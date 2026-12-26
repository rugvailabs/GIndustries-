import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getOrderById, getOrderItems } from '@/lib/shop/orders';
import { formatPaise } from '@/lib/shop/money';

const STATUS_LABEL: Record<string, string> = { pending: 'Pending', paid: 'Paid', failed: 'Failed' };

export default async function ShopOrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const order = await getOrderById(Number(id));
  if (!order) notFound();

  const items = await getOrderItems(order.id);
  const address = [order.address_line1, order.address_line2, order.city, order.state, order.postal_code, order.country]
    .filter(Boolean)
    .join(', ');

  return (
    <div>
      <p><Link href="/admin/shop-orders">&larr; Back to Shop Orders</Link></p>
      <h1>Order {order.order_number}</h1>
      <p className="lede">
        {STATUS_LABEL[order.status] ?? order.status} &middot; Placed {new Date(order.created_at).toLocaleString('en-IN')}
      </p>

      <div className="admin-card">
        <h2 style={{ marginBottom: '0.8rem' }}>Customer</h2>
        <p>
          {order.customer_name}
          <br />
          {order.email}
          <br />
          {order.phone}
        </p>

        <h2 style={{ marginBottom: '0.8rem', marginTop: '1.6rem' }}>Shipping address</h2>
        <p>{address}</p>

        <h2 style={{ marginBottom: '0.8rem', marginTop: '1.6rem' }}>Items</h2>
        <div className="admin-table-scroll">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Options</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Line total</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>
                    {Object.entries(item.selected_options ?? {})
                      .map(([k, v]) => `${k}: ${v}`)
                      .join(', ') || '—'}
                  </td>
                  <td>{item.quantity}</td>
                  <td>{formatPaise(item.price_paise, order.currency)}</td>
                  <td>{formatPaise(item.price_paise * item.quantity, order.currency)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ marginTop: '0.8rem', fontWeight: 600 }}>Total: {formatPaise(order.total_paise, order.currency)}</p>

        <h2 style={{ marginBottom: '0.8rem', marginTop: '1.6rem' }}>Notifications</h2>
        <p>
          {order.email_sent ? 'Email sent ✓' : 'Email not sent —'}
          <br />
          {order.whatsapp_sent ? 'WhatsApp sent ✓' : 'WhatsApp not sent —'}
        </p>
      </div>
    </div>
  );
}
