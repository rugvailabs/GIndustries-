import { NextResponse } from 'next/server';
import { getProductsByIds } from '@/lib/shop/products';
import { createPendingOrder, attachRazorpayOrderId } from '@/lib/shop/orders';
import { isRazorpayConfigured, createRazorpayOrder } from '@/lib/shop/razorpay';
import { effectiveUnitPricePaise } from '@/lib/shop/money';

export const runtime = 'nodejs';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type CreateOrderPayload = {
  customer?: { name?: string; email?: string; phone?: string };
  address?: { line1?: string; line2?: string; city?: string; state?: string; postalCode?: string; country?: string };
  items?: { productId?: number; quantity?: number; selectedOptions?: Record<string, string> }[];
};

export async function POST(request: Request) {
  if (!isRazorpayConfigured()) {
    return NextResponse.json(
      { error: 'Payments are not configured yet. Set RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET (test mode) — see .env.example.' },
      { status: 503 },
    );
  }

  let body: CreateOrderPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const customer = body.customer ?? {};
  const address = body.address ?? {};
  const requestedItems = Array.isArray(body.items) ? body.items : [];

  const name = (customer.name || '').trim();
  const email = (customer.email || '').trim();
  const phone = (customer.phone || '').trim();
  const line1 = (address.line1 || '').trim();
  const city = (address.city || '').trim();
  const state = (address.state || '').trim();
  const postalCode = (address.postalCode || '').trim();
  const country = (address.country || '').trim();

  if (!name || name.length > 120) return NextResponse.json({ error: 'Please enter your full name.' }, { status: 400 });
  if (!email || !EMAIL_RE.test(email)) return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  if (!phone || phone.length < 8) return NextResponse.json({ error: 'Please enter a valid phone number, with country code.' }, { status: 400 });
  if (!line1) return NextResponse.json({ error: 'Please enter your address.' }, { status: 400 });
  if (!city || !state || !postalCode || !country) return NextResponse.json({ error: 'Please complete the shipping address.' }, { status: 400 });

  if (requestedItems.length === 0) {
    return NextResponse.json({ error: 'Your cart is empty.' }, { status: 400 });
  }

  const productIds = requestedItems.map((i) => Number(i.productId)).filter((id) => Number.isInteger(id));
  const products = await getProductsByIds(productIds);
  const productsById = new Map(products.map((p) => [p.id, p]));

  const lines: { productId: number; name: string; pricePaise: number; quantity: number; selectedOptions?: Record<string, string> }[] = [];
  for (const item of requestedItems) {
    const product = productsById.get(Number(item.productId));
    const quantity = Math.trunc(Number(item.quantity));
    if (!product || !product.active) {
      return NextResponse.json({ error: 'One of the items in your cart is no longer available.' }, { status: 400 });
    }
    if (!Number.isFinite(quantity) || quantity < 1) {
      return NextResponse.json({ error: 'Invalid quantity.' }, { status: 400 });
    }
    if (product.stock !== null && quantity > product.stock) {
      return NextResponse.json({ error: `Only ${product.stock} of "${product.name}" left in stock.` }, { status: 400 });
    }

    const selectedOptions: Record<string, string> = {};
    if (product.options.length > 0) {
      const provided = item.selectedOptions ?? {};
      for (const group of product.options) {
        const chosen = String(provided[group.name] ?? '').trim();
        if (!chosen || !group.values.includes(chosen)) {
          return NextResponse.json({ error: `Please select a valid ${group.name} for "${product.name}".` }, { status: 400 });
        }
        selectedOptions[group.name] = chosen;
      }
    }

    // Price (and any bulk-quantity discount) is always computed from the DB, never trusted from the client.
    const pricePaise = effectiveUnitPricePaise(product.price_paise, quantity, product.bulk_discounts);
    lines.push({ productId: product.id, name: product.name, pricePaise, quantity, selectedOptions });
  }

  const { order } = await createPendingOrder(
    { customerName: name, email, phone, addressLine1: line1, addressLine2: (address.line2 || '').trim(), city, state, postalCode, country },
    lines,
  );

  try {
    const razorpayOrder = await createRazorpayOrder(order.total_paise, order.currency, order.order_number);
    await attachRazorpayOrderId(order.id, razorpayOrder.id);

    return NextResponse.json({
      orderId: order.id,
      orderNumber: order.order_number,
      razorpayOrderId: razorpayOrder.id,
      amount: order.total_paise,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch (err) {
    console.error('[checkout] Razorpay order creation failed:', err);
    return NextResponse.json({ error: 'Could not start payment right now. Please try again shortly.' }, { status: 502 });
  }
}
