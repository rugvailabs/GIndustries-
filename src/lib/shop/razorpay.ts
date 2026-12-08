import Razorpay from 'razorpay';
import crypto from 'node:crypto';

export function isRazorpayConfigured(): boolean {
  return Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);
}

let client: Razorpay | null = null;

export function getRazorpayClient(): Razorpay {
  const key_id = process.env.RAZORPAY_KEY_ID;
  const key_secret = process.env.RAZORPAY_KEY_SECRET;
  if (!key_id || !key_secret) {
    throw new Error('RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET are not set — see .env.example.');
  }
  if (!client) client = new Razorpay({ key_id, key_secret });
  return client;
}

export async function createRazorpayOrder(amountPaise: number, currency: string, receipt: string) {
  const instance = getRazorpayClient();
  return instance.orders.create({ amount: amountPaise, currency, receipt, payment_capture: true });
}

/** Verifies the signature Razorpay Checkout returns to the browser on success:
 *  HMAC-SHA256(order_id + "|" + payment_id) using the key secret. */
export function verifyCheckoutSignature(razorpayOrderId: string, razorpayPaymentId: string, signature: string): boolean {
  const key_secret = process.env.RAZORPAY_KEY_SECRET;
  if (!key_secret) return false;
  const expected = crypto.createHmac('sha256', key_secret).update(`${razorpayOrderId}|${razorpayPaymentId}`).digest('hex');
  const expectedBuf = Buffer.from(expected);
  const actualBuf = Buffer.from(signature);
  if (expectedBuf.length !== actualBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}
