import { NextResponse } from 'next/server';
import { verifyCheckoutSignature } from '@/lib/shop/razorpay';
import { getOrderById, getOrderItems, markOrderPaid, markOrderFailed, markNotificationsSent, describeOrderItem } from '@/lib/shop/orders';
import { decrementStock } from '@/lib/shop/products';
import { sendOrderConfirmationEmail } from '@/lib/shop/email';
import { sendWhatsAppMessage, sendWhatsAppTemplateMessage } from '@/lib/shop/whatsapp';
import { formatPaise } from '@/lib/shop/money';

export const runtime = 'nodejs';

type VerifyPayload = {
  orderId?: number;
  razorpay_order_id?: string;
  razorpay_payment_id?: string;
  razorpay_signature?: string;
};

export async function POST(request: Request) {
  let body: VerifyPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const { orderId, razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;
  if (!orderId || !razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return NextResponse.json({ error: 'Missing payment verification fields.' }, { status: 400 });
  }

  const order = await getOrderById(Number(orderId));
  if (!order || order.razorpay_order_id !== razorpay_order_id) {
    return NextResponse.json({ error: 'Order not found.' }, { status: 404 });
  }
  if (order.status === 'paid') {
    return NextResponse.json({ ok: true, orderNumber: order.order_number });
  }

  const valid = verifyCheckoutSignature(razorpay_order_id, razorpay_payment_id, razorpay_signature);
  if (!valid) {
    await markOrderFailed(order.id);
    return NextResponse.json({ error: 'Payment verification failed.' }, { status: 400 });
  }

  await markOrderPaid(order.id, razorpay_payment_id, razorpay_signature);
  const items = await getOrderItems(order.id);
  for (const item of items) {
    if (item.product_id) await decrementStock(item.product_id, item.quantity);
  }

  const address = [order.address_line1, order.address_line2, order.city, order.state, order.postal_code, order.country]
    .filter(Boolean)
    .join(', ');
  const itemsSummary = items.map(describeOrderItem).join(', ');
  const adminWhatsappNumber = process.env.ADMIN_WHATSAPP_NUMBER || '918977650585';

  const paidOrder = { ...order, status: 'paid' as const };
  const orderTotal = formatPaise(order.total_paise, order.currency);
  const templateName = process.env.WHATSAPP_ORDER_TEMPLATE_NAME;
  const customerWhatsapp = templateName
    ? sendWhatsAppTemplateMessage(order.phone, templateName, process.env.WHATSAPP_ORDER_TEMPLATE_LANG || 'en', [
        order.customer_name,
        order.order_number,
        orderTotal,
      ])
    : sendWhatsAppMessage(
        order.phone,
        `Hi ${order.customer_name}, your G Industries order ${order.order_number} is confirmed. Total: ${orderTotal}. We'll be in touch with shipping details.`,
      );
  const [emailOk, whatsappOk] = await Promise.all([
    sendOrderConfirmationEmail(paidOrder, items),
    customerWhatsapp,
    sendWhatsAppMessage(
      adminWhatsappNumber,
      `New order ${order.order_number} — ${order.customer_name} (${order.phone}). Items: ${itemsSummary}. Total: ${formatPaise(order.total_paise, order.currency)}. Ship to: ${address}`,
    ),
  ]);
  await markNotificationsSent(order.id, { email: emailOk, whatsapp: whatsappOk });

  return NextResponse.json({ ok: true, orderNumber: order.order_number });
}
