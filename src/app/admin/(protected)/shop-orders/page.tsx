import { listOrders, getOrderItems } from '@/lib/shop/orders';
import { formatPaise } from '@/lib/shop/money';

const STATUS_LABEL: Record<string, string> = { pending: 'Pending', paid: 'Paid', failed: 'Failed' };

export default async function ShopOrdersPage() {
  const orders = await listOrders();
  const itemsByOrder = await Promise.all(orders.map((o) => getOrderItems(o.id)));

  return (
    <div>
      <h1>Shop Orders</h1>
      <p className="lede">Orders placed through the Shop checkout, most recent first.</p>

      <div className="admin-card">
        {orders.length === 0 ? (
          <p>No orders yet.</p>
        ) : (
          <div className="admin-table-scroll">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order #</th>
                  <th>Customer</th>
                  <th>Contact</th>
                  <th>Shipping address</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Notifications</th>
                  <th>Placed</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o, i) => (
                  <tr key={o.id}>
                    <td>{o.order_number}</td>
                    <td>{o.customer_name}</td>
                    <td>
                      {o.email}
                      <br />
                      {o.phone}
                    </td>
                    <td>
                      {[o.address_line1, o.address_line2, o.city, o.state, o.postal_code, o.country]
                        .filter(Boolean)
                        .join(', ')}
                    </td>
                    <td>
                      {itemsByOrder[i].map((item) => (
                        <div key={item.id}>
                          {item.name} × {item.quantity}
                        </div>
                      ))}
                    </td>
                    <td>{formatPaise(o.total_paise, o.currency)}</td>
                    <td>{STATUS_LABEL[o.status] ?? o.status}</td>
                    <td>
                      {o.email_sent ? 'Email ✓' : 'Email —'}
                      <br />
                      {o.whatsapp_sent ? 'WhatsApp ✓' : 'WhatsApp —'}
                    </td>
                    <td>{new Date(o.created_at).toLocaleString('en-IN')}</td>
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
