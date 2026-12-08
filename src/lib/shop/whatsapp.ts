/** Sends a freeform WhatsApp text message via the Meta WhatsApp Cloud API.
 *  Returns false (and logs) instead of throwing when unconfigured or the
 *  recipient hasn't messaged the business number within the last 24h —
 *  mirrors how the Resend email helper degrades when RESEND_API_KEY is unset. */
export async function sendWhatsAppMessage(toPhone: string, body: string): Promise<boolean> {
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
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to,
        type: 'text',
        text: { body, preview_url: false },
      }),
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
