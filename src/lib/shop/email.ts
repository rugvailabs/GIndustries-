import { Resend } from 'resend';
import { formatPaise } from './money';
import type { ShopOrder, ShopOrderItem } from './orders';

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const ADMIN_ORDER_EMAILS = (process.env.ADMIN_ORDER_EMAILS || 'mvskiran@gindustries.co.in,gindustries.md@gmail.com')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

export async function sendOrderConfirmationEmail(order: ShopOrder, items: ShopOrderItem[]): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn('[order-email] RESEND_API_KEY not configured — skipping order confirmation email.');
    return false;
  }
  const fromAddress = process.env.RESEND_FROM_EMAIL || 'G Industries Shop <onboarding@resend.dev>';

  function describeItem(item: ShopOrderItem): string {
    const options = Object.entries(item.selected_options ?? {});
    const optionsSuffix = options.length > 0 ? ` (${options.map(([k, v]) => `${k}: ${v}`).join(', ')})` : '';
    return `${escapeHtml(item.name)}${escapeHtml(optionsSuffix)} × ${item.quantity}`;
  }

  const rows = items
    .map(
      (item) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#0C0404;font-family:sans-serif;font-size:14px;">${describeItem(item)}</td><td style="padding:6px 0;color:#0C0404;font-family:sans-serif;font-size:14px;text-align:right;">${formatPaise(item.price_paise * item.quantity, order.currency)}</td></tr>`,
    )
    .join('');

  const address = [order.address_line1, order.address_line2, order.city, order.state, order.postal_code, order.country]
    .filter(Boolean)
    .join(', ');

  const html = `
    <div style="font-family:sans-serif;max-width:560px;">
      <h2 style="color:#000B24;margin-bottom:4px;">Order confirmed — ${escapeHtml(order.order_number)}</h2>
      <p style="color:#5B5F66;margin-top:0;">Thanks for your order, ${escapeHtml(order.customer_name)}. Here's a summary.</p>
      <table style="border-collapse:collapse;width:100%;margin:16px 0;">${rows}</table>
      <p style="font-weight:600;color:#0C0404;">Total: ${formatPaise(order.total_paise, order.currency)}</p>
      <p style="color:#5B5F66;font-size:13px;"><strong>Shipping to:</strong><br/>${escapeHtml(address)}</p>
      <p style="color:#5B5F66;font-size:13px;">We'll be in touch if we need anything else. — G Industries</p>
    </div>
  `;

  const text = [
    `Order confirmed — ${order.order_number}`,
    `Thanks for your order, ${order.customer_name}.`,
    '',
    ...items.map((item) => {
      const options = Object.entries(item.selected_options ?? {});
      const optionsSuffix = options.length > 0 ? ` (${options.map(([k, v]) => `${k}: ${v}`).join(', ')})` : '';
      return `${item.name}${optionsSuffix} x ${item.quantity} — ${formatPaise(item.price_paise * item.quantity, order.currency)}`;
    }),
    '',
    `Total: ${formatPaise(order.total_paise, order.currency)}`,
    '',
    `Shipping to: ${address}`,
  ].join('\n');

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromAddress,
      to: [order.email],
      bcc: ADMIN_ORDER_EMAILS,
      subject: `Order confirmed — ${order.order_number}`,
      html,
      text,
    });
    if (error) {
      console.error('[order-email] Resend error:', error);
      return false;
    }
    return true;
  } catch (err) {
    console.error('[order-email] Unexpected error:', err);
    return false;
  }
}
