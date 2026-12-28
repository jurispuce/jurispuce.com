#!/usr/bin/env node
/**
 * Email confirmed newsletter subscribers about a new edition.
 *
 * Usage:
 *   npm run newsletter-notify -- <edition-slug> [--dry-run] [--to a@x.com]
 *
 *   edition-slug   File name in content/newsletter/ without .md
 *                  (e.g. "audit-without-a-plan"). Its front matter "language"
 *                  ("en" or "lv") decides who gets it: subscribers who chose
 *                  that language or "all".
 *   --dry-run      List recipients and print the email; send nothing.
 *   --to           Send only to this address (a test); not recorded as sent.
 *
 * Run it after the edition is live on jurispuce.com (pushed and deployed).
 * Each subscriber gets each edition once: re-running skips people already
 * recorded in newsletter_sends.
 *
 * Needs in .env: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, GMAIL_USER, GMAIL_APP_PASSWORD
 */
import { readFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import 'dotenv/config';
import yaml from 'js-yaml';
import { db, mailer, FROM, SITE_URL } from '../netlify/lib/newsletter.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const die = (m) => { console.error(`\nError: ${m}\n`); process.exit(1); };

const args = process.argv.slice(2);
const slug = args.find((a) => !a.startsWith('--'));
const dryRun = args.includes('--dry-run');
const toIdx = args.indexOf('--to');
const testTo = toIdx >= 0 ? args[toIdx + 1] : null;
if (!slug || !/^[a-z0-9-]+$/.test(slug)) die('give the edition slug, e.g. npm run newsletter-notify -- audit-without-a-plan');

const raw = await readFile(resolve(ROOT, 'content/newsletter', `${slug}.md`), 'utf8').catch(() => die(`content/newsletter/${slug}.md not found`));
const fm = yaml.load(raw.split(/^---$/m)[1]);
if (fm.draft) die('this edition is a draft');
const lang = fm.language === 'lv' ? 'lv' : 'en';
const url = `${SITE_URL}/newsletter/${slug}/`;

const live = await fetch(url, { method: 'HEAD' }).then((r) => r.ok).catch(() => false);
if (!live && !dryRun) die(`${url} is not live yet. Push and wait for the deploy first.`);

let recipients;
if (testTo) {
  recipients = [{ id: null, email: testTo, unsubscribe_token: 'test' }];
} else {
  const subs = await db(`newsletter_subscribers?status=eq.confirmed&lang=in.(all,${lang})&select=id,email,unsubscribe_token`);
  const sent = new Set((await db(`newsletter_sends?edition_slug=eq.${slug}&select=subscriber_id`)).map((r) => r.subscriber_id));
  recipients = subs.filter((s) => !sent.has(s.id));
}

const intro = lang === 'lv' ? 'Jauns izdevums:' : 'A new edition is up:';
const readMore = lang === 'lv' ? 'Lasīt' : 'Read it';
const unsubWord = lang === 'lv' ? 'Atrakstīties' : 'Unsubscribe';

function message(r) {
  const unsub = `${SITE_URL}/newsletter/unsubscribe/?token=${r.unsubscribe_token}`;
  return {
    from: FROM(),
    to: r.email,
    subject: fm.title,
    headers: {
      'List-Unsubscribe': `<${SITE_URL}/.netlify/functions/newsletter-unsubscribe?token=${r.unsubscribe_token}>`,
      'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
    },
    text: `${intro}\n\n${fm.title}\n\n${fm.description || ''}\n\n${readMore}: ${url}\n\n--\nJuris Puce · Become better @ AI&Cybersec\n${unsubWord}: ${unsub}\n`,
  };
}

console.log(`Edition: ${fm.title} [${lang}]\nURL: ${url}\nRecipients: ${recipients.length}${dryRun ? ' (dry run)' : ''}`);
if (dryRun) {
  recipients.forEach((r) => console.log(`  ${r.email}`));
  if (recipients[0]) console.log('\n' + message(recipients[0]).text);
  process.exit(0);
}

let ok = 0;
for (const r of recipients) {
  try {
    await mailer().sendMail(message(r));
    if (r.id) await db('newsletter_sends', { method: 'POST', body: { subscriber_id: r.id, edition_slug: slug } });
    ok++;
    console.log(`  sent ${r.email}`);
  } catch (err) {
    console.error(`  FAILED ${r.email}: ${err.message}`);
  }
  await new Promise((res) => setTimeout(res, 1500)); // stay well under Gmail's sending limits
}
console.log(`\nDone: ${ok}/${recipients.length} sent.`);
