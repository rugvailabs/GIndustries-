import { query, queryOne } from '@/lib/db';

export type ShopOrder = {
  id: number;
  order_number: string;
  customer_name: string;
  email: string;
  phone: string;
  address_line1: string;
  address_line2: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  subtotal_paise: number;
  total_paise: number;
  currency: string;
  status: 'pending' | 'paid' | 'failed';
  razorpay_order_id: string | null;
  razorpay_payment_id: string | null;
  razorpay_signature: string | null;
  email_sent: boolean;
  whatsapp_sent: boolean;
  created_at: string;
  updated_at: string;
};

export type ShopOrderItem = {
  id: number;
  order_id: number;
  product_id: number | null;
  name: string;
  price_paise: number;
  quantity: number;
  selected_options: Record<string, string>;
};

export function describeOrderItem(item: Pick<ShopOrderItem, 'name' | 'quantity' | 'selected_options'>): string {
  const options = Object.entries(item.selected_options ?? {});
  const optionsSuffix = options.length > 0 ? ` (${options.map(([k, v]) => `${k}: ${v}`).join(', ')})` : '';
  return `${item.name}${optionsSuffix} x${item.quantity}`;
}

export type OrderAddress = {
  customerName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
};

export type OrderLineInput = {
  productId: number;
  name: string;
  pricePaise: number;
  quantity: number;
  selectedOptions?: Record<string, string>;
};

function generateOrderNumber(): string {
  const stamp = Date.now().toString(36).toUpperCase();
  const rand = Math.floor(Math.random() * 1296).toString(36).toUpperCase().padStart(2, '0');
  return `GI-${stamp}${rand}`;
}

export async function createPendingOrder(address: OrderAddress, items: OrderLineInput[]): Promise<{ order: ShopOrder; items: ShopOrderItem[] }> {
  const subtotalPaise = items.reduce((sum, item) => sum + item.pricePaise * item.quantity, 0);
  const totalPaise = subtotalPaise; // no shipping/tax surcharge in this demo flow

  const order = await queryOne<ShopOrder>(
    `INSERT INTO shop_orders
       (order_number, customer_name, email, phone, address_line1, address_line2, city, state, postal_code, country, subtotal_paise, total_paise)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
     RETURNING *`,
    [
      generateOrderNumber(),
      address.customerName,
      address.email,
      address.phone,
      address.addressLine1,
      address.addressLine2,
      address.city,
      address.state,
      address.postalCode,
      address.country,
      subtotalPaise,
      totalPaise,
    ],
  );
  if (!order) throw new Error('Failed to create order');

  const orderItems: ShopOrderItem[] = [];
  for (const item of items) {
    const row = await queryOne<ShopOrderItem>(
      `INSERT INTO shop_order_items (order_id, product_id, name, price_paise, quantity, selected_options)
       VALUES ($1, $2, $3, $4, $5, $6::jsonb)
       RETURNING *`,
      [order.id, item.productId, item.name, item.pricePaise, item.quantity, JSON.stringify(item.selectedOptions ?? {})],
    );
    if (row) orderItems.push(row);
  }

  return { order, items: orderItems };
}

export async function attachRazorpayOrderId(orderId: number, razorpayOrderId: string): Promise<void> {
  await query('UPDATE shop_orders SET razorpay_order_id = $2, updated_at = now() WHERE id = $1', [orderId, razorpayOrderId]);
}

export async function getOrderById(orderId: number): Promise<ShopOrder | null> {
  return queryOne<ShopOrder>('SELECT * FROM shop_orders WHERE id = $1', [orderId]);
}

export async function getOrderItems(orderId: number): Promise<ShopOrderItem[]> {
  return query<ShopOrderItem>('SELECT * FROM shop_order_items WHERE order_id = $1 ORDER BY id ASC', [orderId]);
}

export async function markOrderPaid(orderId: number, paymentId: string, signature: string): Promise<void> {
  await query(
    `UPDATE shop_orders SET status = 'paid', razorpay_payment_id = $2, razorpay_signature = $3, updated_at = now() WHERE id = $1`,
    [orderId, paymentId, signature],
  );
}

export async function markOrderFailed(orderId: number): Promise<void> {
  await query(`UPDATE shop_orders SET status = 'failed', updated_at = now() WHERE id = $1`, [orderId]);
}

export async function markNotificationsSent(orderId: number, flags: { email?: boolean; whatsapp?: boolean }): Promise<void> {
  if (flags.email) await query('UPDATE shop_orders SET email_sent = true WHERE id = $1', [orderId]);
  if (flags.whatsapp) await query('UPDATE shop_orders SET whatsapp_sent = true WHERE id = $1', [orderId]);
}

export async function listOrders(): Promise<ShopOrder[]> {
  return query<ShopOrder>('SELECT * FROM shop_orders ORDER BY created_at DESC LIMIT 200');
}
