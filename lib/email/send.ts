/**
 * Outgoing email through Gmail SMTP (GMAIL_USER + GMAIL_APP_PASSWORD).
 * Without those env vars (local dev) messages are printed to the server console instead,
 * so sign-in codes are visible in the terminal.
 */
import type { Transporter } from 'nodemailer';

export interface SentMail {
  to: string; subject: string; html: string; text: string;
  /** English version; sent instead when the recipient reads the platform in English */
  en?: { subject: string; html: string; text: string };
  /** language to use regardless of the recipient's saved preference (e.g. the page that asked for a code) */
  lang?: 'ar' | 'en';
}
type Transport = (m: SentMail) => Promise<boolean>;

let override: Transport | null = null;
/** Replace delivery, e.g. to capture messages (pass null to restore). */
export function setMailTransport(t: Transport | null) { override = t; }

let gmail: Transporter | null = null;
async function gmailTransport(): Promise<Transporter> {
  if (!gmail) {
    const nodemailer = await import('nodemailer');
    gmail = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: { user: process.env.GMAIL_USER, pass: (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '') },
      // fail fast inside a serverless request instead of hanging until the platform timeout
      connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 20000,
    });
  }
  return gmail;
}

export function mailConfigured() {
  return Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD);
}

/** 'not_configured' on a deployed server without Gmail settings (local dev prints emails to the console instead). */
export function mailProblem(): 'not_configured' | null {
  if (override) return null;
  return process.env.VERCEL && !mailConfigured() ? 'not_configured' : null;
}

/** Log in to Gmail without sending anything (team-only diagnostics). */
export async function verifyMailLogin(): Promise<string> {
  if (!mailConfigured()) return 'not configured';
  try {
    await (await gmailTransport()).verify();
    return 'ok';
  } catch (e) {
    return (e as Error).message.replace(process.env.GMAIL_APP_PASSWORD ?? '\u0000', '***').slice(0, 200);
  }
}

async function recipientLang(email: string): Promise<'ar' | 'en'> {
  try {
    const { one } = await import('@/lib/db');
    const r = await one<{ lang: string }>(`select lang from users where email = $1`, [email.trim().toLowerCase()]);
    return r?.lang === 'en' ? 'en' : 'ar';
  } catch { return 'ar'; }
}

/** The version of a message in the language its recipient uses. */
async function localized(m: SentMail): Promise<SentMail> {
  const { en, lang, ...ar } = m;
  if (!en) return ar;
  return (lang ?? (await recipientLang(m.to))) === 'en' ? { to: m.to, ...en } : ar;
}

/** Deliver one message. Never throws; returns false when delivery failed. */
export async function deliver(msg: SentMail): Promise<boolean> {
  try {
    const m = await localized(msg);
    if (override) return await override(m);
    // demo accounts use the reserved .invalid TLD (RFC 2606): never try to deliver to them
    if (/\.invalid$/i.test(m.to.trim())) return true;
    if (!mailConfigured()) {
      if (process.env.VERCEL) {
        console.error('[email] not sent: set GMAIL_USER and GMAIL_APP_PASSWORD in Vercel → Settings → Environment Variables, then redeploy');
        return false;
      }
      console.log(`\n✉️  [email → ${m.to}] ${m.subject}\n${m.text}\n`);
      return true;
    }
    const t = await gmailTransport();
    const fromName = process.env.MAIL_FROM_NAME || 'Reject2Value';
    await t.sendMail({ from: `"${fromName}" <${process.env.GMAIL_USER}>`, to: m.to, subject: m.subject, html: m.html, text: m.text });
    return true;
  } catch (e) {
    console.error('[email] delivery failed:', (e as Error).message);
    return false;
  }
}

/** Fire-and-forget delivery for flow notifications: the user's action must not fail because mail did. */
export function notify(m: SentMail | SentMail[]): Promise<void> {
  const list = Array.isArray(m) ? m : [m];
  return Promise.all(list.filter((x) => x.to).map(deliver)).then(() => undefined);
}

/** Send after the HTTP response has gone out (Vercel keeps the function alive for it); outside a request, send now. */
export async function sendLater(m: SentMail | SentMail[]): Promise<void> {
  try {
    const { after } = await import('next/server');
    after(() => notify(m));
  } catch {
    await notify(m);
  }
}

export function teamEmail(): string {
  return process.env.TEAM_EMAIL || process.env.GMAIL_USER || '';
}
