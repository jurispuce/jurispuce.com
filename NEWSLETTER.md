# Newsletter: site copy and email subscribers

The LinkedIn newsletter **Become better @ AI&Cybersec** is mirrored at `/newsletter/`. Readers who don't use LinkedIn can read every edition there and subscribe by email. They choose **all editions**, **English only** or **Latvian only**.

## Publishing a new edition

1. Publish on LinkedIn as usual.
2. Add `content/newsletter/<slug>.md`:
   ```yaml
   ---
   title: "…"
   date: 2027-01-04T09:00:00+02:00
   description: "One or two sentences; this is also the email teaser."
   language: "en"            # or "lv": decides who is emailed
   thumbnail: "/images/newsletter/<slug>/cover.jpg"
   linkedinUrl: "https://www.linkedin.com/pulse/…"   # becomes rel=canonical
   ---
   ```
   Put the images in `static/images/newsletter/<slug>/`.
3. Commit, push and wait for the deploy.
4. Email subscribers:
   ```bash
   npm run newsletter-notify -- <slug> --dry-run      # check who gets it
   npm run newsletter-notify -- <slug> --to you@x.com  # test email
   npm run newsletter-notify -- <slug>                 # send
   ```
   Re-running is safe. `newsletter_sends` records who already got each edition.

## How sign-up works

- The form on `/newsletter/` and under each edition posts to the Netlify function `newsletter-subscribe`. The function stores a **pending** row and emails a confirmation link (double opt-in, valid for 7 days).
- The link opens `/newsletter/confirm/`, where the reader clicks a button. Confirming on page load would let mail scanners that pre-open links confirm without the reader. Signing up again with a confirmed address only changes the language choice once that new link is confirmed.
- Every email has an unsubscribe link (`/newsletter/unsubscribe/`) and a one-click `List-Unsubscribe` header.
- Data lives in Supabase tables `newsletter_subscribers` and `newsletter_sends` (migration `0003`). RLS is on with no policies, so only the service-role key (functions and script) can reach them.

## One-time setup

1. Run `supabase/migrations/0003_newsletter_subscribers.sql` in the Supabase SQL editor.
2. In Netlify → Site configuration → Environment variables, add (scope: Functions):
   `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `GMAIL_USER`, `GMAIL_APP_PASSWORD`, and `SITE_URL=https://jurispuce.com`.
   These are the same values as in your local `.env`.
3. Redeploy, then subscribe yourself once to test the whole loop.

Mail goes through the same Gmail account as the course emails, at about 1.5 seconds per message. That is fine for hundreds of subscribers. Past a few thousand, move to a sending service.
