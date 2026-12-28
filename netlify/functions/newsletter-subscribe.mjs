// POST {email, lang, website} -> stores a pending sign-up and emails a confirm link.
// Always answers the same way whether or not the address is already subscribed,
// so the form cannot be used to find out who is on the list.
import { db, token, mailer, FROM, json, readJson, SITE_URL, LANGS, LANG_LABEL } from '../lib/newsletter.mjs';

const EMAIL_RE = /^[^\s@<>"]{1,64}@[^\s@<>"]{1,190}\.[a-z]{2,}$/i;
const RESEND_AFTER_MS = 2 * 60 * 1000;
const CONFIRM_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const OK = { ok: true };

export default async (req) => {
  const body = await readJson(req);
  if (!body) return json(405, { error: 'Use POST with a JSON body.' });
  if (body.website) return json(200, OK); // honeypot filled: quietly drop

  const email = String(body.email || '').trim().toLowerCase();
  const lang = LANGS.includes(body.lang) ? body.lang : 'all';
  if (!EMAIL_RE.test(email)) return json(400, { error: 'Please enter a valid email address.' });

  try {
    const [row] = await db(`newsletter_subscribers?email=eq.${encodeURIComponent(email)}&select=id,status,lang,confirm_sent_at`);
    if (row?.confirm_sent_at && Date.now() - Date.parse(row.confirm_sent_at) < RESEND_AFTER_MS) {
      return json(200, OK); // a link went out moments ago; don't flood the inbox
    }
    const confirm = token();
    const patch = {
      pending_lang: lang,
      confirm_token: confirm,
      confirm_expires_at: new Date(Date.now() + CONFIRM_TTL_MS).toISOString(),
      confirm_sent_at: new Date().toISOString(),
    };
    if (row) {
      await db(`newsletter_subscribers?id=eq.${row.id}`, { method: 'PATCH', body: patch });
    } else {
      await db('newsletter_subscribers', { method: 'POST', body: { email, lang, status: 'pending', ...patch } });
    }

    const link = `${SITE_URL}/newsletter/confirm/?token=${confirm}`;
    const already = row?.status === 'confirmed';
    await mailer().sendMail({
      from: FROM(),
      to: email,
      subject: already ? 'Confirm your newsletter settings' : 'Confirm your subscription: Become better @ AI&Cybersec',
      text: [
        'Hi,',
        '',
        already
          ? `Someone, hopefully you, asked to change your newsletter emails to ${LANG_LABEL[lang]}. Confirm here:`
          : `Thanks for signing up for my newsletter (${LANG_LABEL[lang]}). Confirm your address here:`,
        link,
        '',
        'The link works for 7 days. If you did not ask for this, ignore this email and nothing will change.',
        '',
        'Juris Puce',
        SITE_URL,
      ].join('\n'),
    });
    return json(200, OK);
  } catch (err) {
    console.error('newsletter-subscribe', err);
    return json(500, { error: 'Sign-up is not working right now. Please try again later.' });
  }
};
