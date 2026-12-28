// Shared helpers for the newsletter functions and the notify script.
// Talks to Supabase through its REST API with the service-role key, and sends
// mail through Gmail SMTP, the same account the course emails use.
import crypto from 'node:crypto';
import nodemailer from 'nodemailer';

export const SITE_URL = (process.env.SITE_URL || 'https://jurispuce.com').replace(/\/$/, '');
export const LANGS = ['all', 'en', 'lv'];
export const LANG_LABEL = { all: 'all editions', en: 'English editions only', lv: 'Latvian editions only' };

function env(name) {
  const v = process.env[name];
  if (!v) throw new Error(`${name} is not set`);
  return v;
}

export async function db(path, { method = 'GET', body, prefer } = {}) {
  const key = env('SUPABASE_SERVICE_ROLE_KEY');
  const res = await fetch(`${env('SUPABASE_URL').replace(/\/$/, '')}/rest/v1/${path}`, {
    method,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      ...(prefer ? { Prefer: prefer } : {}),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Supabase ${method} ${path.split('?')[0]}: ${res.status} ${text}`);
  return text ? JSON.parse(text) : null;
}

export const token = () => crypto.randomBytes(24).toString('hex');

let transport;
export function mailer() {
  transport ||= nodemailer.createTransport({
    service: 'gmail',
    auth: { user: env('GMAIL_USER'), pass: env('GMAIL_APP_PASSWORD') },
  });
  return transport;
}

export const FROM = () => `"Juris Puce" <${env('GMAIL_USER')}>`;

export function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}

export async function readJson(req) {
  if (req.method !== 'POST') return null;
  try { return await req.json(); } catch { return null; }
}

export const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
