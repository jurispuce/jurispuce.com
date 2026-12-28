-- Newsletter subscribers for the site copy of "Become better @ AI&Cybersec".
-- Run via Supabase CLI (`supabase db push`) or paste into the SQL editor.
--
-- Model:
--   * Readers subscribe on /newsletter/ and choose which editions they want:
--     'all', 'en' (English only) or 'lv' (Latvian only).
--   * Double opt-in: a row starts 'pending' and becomes 'confirmed' only when
--     the reader opens the link in the confirmation email.
--   * Only the Netlify functions and the notify script touch this table, with
--     the service-role key. RLS is on with no policies, so the anon key used
--     by the browser can neither read nor write it.

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.newsletter_subscribers (
    id                   uuid        primary key default gen_random_uuid(),
    email                text        not null unique check (email = lower(email)),
    lang                 text        not null default 'all' check (lang in ('all', 'en', 'lv')),
    status               text        not null default 'pending'
                                     check (status in ('pending', 'confirmed', 'unsubscribed')),
    -- Language asked for in the latest sign-up; applied when that sign-up is confirmed.
    pending_lang         text        check (pending_lang in ('all', 'en', 'lv')),
    confirm_token        text        unique,
    confirm_expires_at   timestamptz,
    confirm_sent_at      timestamptz,
    unsubscribe_token    text        not null unique
                                     default encode(extensions.gen_random_bytes(24), 'hex'),
    created_at           timestamptz not null default now(),
    confirmed_at         timestamptz,
    unsubscribed_at      timestamptz
);

comment on table public.newsletter_subscribers is
    'Email subscribers to the newsletter copy on jurispuce.com (double opt-in).';

alter table public.newsletter_subscribers enable row level security;

-- One row per edition per subscriber, so a re-run of the notify script
-- never emails the same person twice about the same edition.
create table if not exists public.newsletter_sends (
    subscriber_id uuid        not null references public.newsletter_subscribers(id) on delete cascade,
    edition_slug  text        not null,
    sent_at       timestamptz not null default now(),
    primary key (subscriber_id, edition_slug)
);

alter table public.newsletter_sends enable row level security;
