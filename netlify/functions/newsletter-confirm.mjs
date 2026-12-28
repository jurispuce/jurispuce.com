// POST {token} -> confirms a pending sign-up (or a language change).
// The emailed link opens a page with a button rather than confirming on GET,
// so mail scanners that pre-open links cannot confirm on the reader's behalf.
import { db, json, readJson } from '../lib/newsletter.mjs';

export default async (req) => {
  const body = await readJson(req);
  const t = String(body?.token || '');
  if (!/^[a-f0-9]{48}$/.test(t)) return json(400, { error: 'Invalid link.' });
  try {
    const [row] = await db(`newsletter_subscribers?confirm_token=eq.${t}&select=id,lang,pending_lang,confirm_expires_at,confirmed_at`);
    if (!row || Date.parse(row.confirm_expires_at) < Date.now()) return json(410, { error: 'This link has expired.' });
    await db(`newsletter_subscribers?id=eq.${row.id}`, {
      method: 'PATCH',
      body: {
        status: 'confirmed',
        lang: row.pending_lang || row.lang,
        pending_lang: null,
        confirm_token: null,
        confirm_expires_at: null,
        confirmed_at: row.confirmed_at || new Date().toISOString(),
        unsubscribed_at: null,
      },
    });
    return json(200, { ok: true });
  } catch (err) {
    console.error('newsletter-confirm', err);
    return json(500, { error: 'Please try again later.' });
  }
};
