// POST {token} from the unsubscribe page, or a one-click POST from the mail
// client (RFC 8058 List-Unsubscribe-Post, token in the query string).
import { db, json } from '../lib/newsletter.mjs';

export default async (req) => {
  if (req.method !== 'POST') return json(405, { error: 'Use POST.' });
  let t = new URL(req.url).searchParams.get('token') || '';
  if (!t) { try { t = (await req.json()).token || ''; } catch { /* form or empty body */ } }
  t = String(t);
  if (!/^[a-f0-9]{48}$/.test(t)) return json(400, { error: 'Invalid link.' });
  try {
    const rows = await db(`newsletter_subscribers?unsubscribe_token=eq.${t}`, {
      method: 'PATCH',
      prefer: 'return=representation',
      body: { status: 'unsubscribed', unsubscribed_at: new Date().toISOString(), confirm_token: null, pending_lang: null },
    });
    if (!rows?.length) return json(404, { error: 'Link not found.' });
    return json(200, { ok: true });
  } catch (err) {
    console.error('newsletter-unsubscribe', err);
    return json(500, { error: 'Please try again later.' });
  }
};
