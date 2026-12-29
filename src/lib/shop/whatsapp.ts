/** Sends WhatsApp messages via the Meta WhatsApp Cloud API. Returns false
 *  (and logs) instead of throwing when unconfigured or the send is rejected —
 *  mirrors how the Resend email helper degrades when RESEND_API_KEY is unset. */

async function postWhatsAppMessage(toPhone: string, message: Record<string, unknown>): Promise<boolean> {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const apiVersion = process.env.WHATSAPP_API_VERSION || 'v21.0';

  if (!token || !phoneNumberId) {
    console.warn('[whatsapp] WHATSAPP_ACCESS_TOKEN / WHATSAPP_PHONE_NUMBER_ID not configured — skipping WhatsApp confirmation.');
    return false;
  }

  const to = toPhone.replace(/[^\d+]/g, '');

  try {
    const res = await fetch(`https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ messaging_product: 'whatsapp', recipient_type: 'individual', to, ...message }),
    });
    if (!res.ok) {
      const errorBody = await res.text();
      console.error('[whatsapp] send failed:', res.status, errorBody);
      return false;
    }
    return true;
  } catch (err) {
    console.error('[whatsapp] Unexpected error:', err);
    return false;
  }
}

/** Freeform text message. Meta only delivers this if the recipient has
 *  messaged the business number within the last 24h — otherwise it's
 *  silently rejected. Use sendWhatsAppTemplateMessage for first-contact
 *  notifications like an order confirmation. */
export async function sendWhatsAppMessage(toPhone: string, body: string): Promise<boolean> {
  return postWhatsAppMessage(toPhone, { type: 'text', text: { body, preview_url: false } });
}

/** Pre-approved template message — required to reach a customer who hasn't
 *  messaged the business number first. Create and get the template approved
 *  in Meta Business Manager > WhatsApp Manager > Message Templates; its name,
 *  language, and body variable count/order must match bodyParams exactly. */
export async function sendWhatsAppTemplateMessage(
  toPhone: string,
  templateName: string,
  languageCode: string,
  bodyParams: string[],
): Promise<boolean> {
  return postWhatsAppMessage(toPhone, {
    type: 'template',
    template: {
      name: templateName,
      language: { code: languageCode },
      components: bodyParams.length
        ? [{ type: 'body', parameters: bodyParams.map((text) => ({ type: 'text', text })) }]
        : undefined,
    },
  });
}
