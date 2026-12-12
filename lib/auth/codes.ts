/** One-time 6-digit email codes: hashed at rest, 10-minute expiry, 5 attempts, rate-limited per email and purpose. */
import crypto from 'node:crypto';
import { query, one, json } from '@/lib/db';
import { deliver, mailProblem } from '@/lib/email/send';
import { tpl } from '@/lib/email/templates';
import { serverLang } from '@/lib/i18n-server';
import { serverSecret } from './session';

export type Purpose = 'signup' | 'login' | 'team' | 'team_signup';
export const CODE_TTL_MS = 10 * 60 * 1000;
export const MAX_ATTEMPTS = 5;
const MIN_GAP_MS = 60 * 1000;
const MAX_PER_HOUR = 5;
/** One IP may request at most this many codes per 10 minutes, whatever the email. */
export const CODES_PER_IP = 10;
/** All code emails together per hour (Gmail allows ~500 messages a day). */
export const CODES_GLOBAL_PER_HOUR = 150;

export function normalizeEmail(email: string): string {
  return String(email ?? '').trim().toLowerCase();
}

export function isEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 254;
}

function hashCode(email: string, purpose: Purpose, code: string): string {
  return crypto.createHmac('sha256', serverSecret()).update(`${email}|${purpose}|${code}`).digest('hex');
}

export type IssueResult = { ok: true } | { ok: false; error: 'rate' | 'email' | 'mail_config' };

/** Create and email a code. The row is removed again if the email could not be sent. */
export async function issueCode(rawEmail: string, purpose: Purpose, payload?: unknown, ip?: string | null): Promise<IssueResult> {
  if (mailProblem()) return { ok: false, error: 'mail_config' };
  const email = normalizeEmail(rawEmail);
  const now = Date.now();
  const limits = await one<{ by_ip: number; total: number }>(
    `select count(*) filter (where ip = $1 and created_at > $2)::int as by_ip, count(*) filter (where created_at > $3)::int as total
     from auth_codes where created_at > $3`,
    [ip ?? '', new Date(now - 10 * 60 * 1000).toISOString(), new Date(now - 3600 * 1000).toISOString()],
  );
  if (ip && (limits?.by_ip ?? 0) >= CODES_PER_IP) return { ok: false, error: 'rate' };
  if ((limits?.total ?? 0) >= CODES_GLOBAL_PER_HOUR) return { ok: false, error: 'rate' };
  const recent = await query<{ created_at: string | Date }>(
    `select created_at from auth_codes where email = $1 and purpose = $2 and created_at > $3 order by created_at desc`,
    [email, purpose, new Date(now - 3600 * 1000).toISOString()],
  );
  if (recent.length >= MAX_PER_HOUR) return { ok: false, error: 'rate' };
  if (recent.length && now - new Date(recent[0].created_at).getTime() < MIN_GAP_MS) return { ok: false, error: 'rate' };

  const code = String(crypto.randomInt(0, 1_000_000)).padStart(6, '0');
  const row = await one<{ id: number }>(
    `insert into auth_codes (email, purpose, code_hash, payload, expires_at, created_at, ip)
     values ($1, $2, $3, $4, $5, $6, $7) returning id`,
    [email, purpose, hashCode(email, purpose, code), payload === undefined ? null : json(payload),
      new Date(now + CODE_TTL_MS).toISOString(), new Date(now).toISOString(), ip ?? null],
  );
  const sent = await deliver({ ...tpl.code(email, purpose, code), lang: await serverLang() });
  if (!sent) {
    await query(`delete from auth_codes where id = $1`, [row!.id]);
    return { ok: false, error: 'email' };
  }
  return { ok: true };
}

export type VerifyResult<P = unknown> = { ok: true; payload: P } | { ok: false; error: 'invalid' | 'expired' | 'attempts' };

/** Check the latest unconsumed code for this email + purpose. */
export async function verifyCode<P = unknown>(rawEmail: string, purpose: Purpose, rawCode: string): Promise<VerifyResult<P>> {
  const email = normalizeEmail(rawEmail);
  const code = String(rawCode ?? '').replace(/\D/g, '');
  const row = await one<{ id: number; code_hash: string; attempts: number; expires_at: string | Date; payload: P }>(
    `select id, code_hash, attempts, expires_at, payload from auth_codes
     where email = $1 and purpose = $2 and consumed_at is null order by created_at desc limit 1`,
    [email, purpose],
  );
  if (!row) return { ok: false, error: 'expired' };
  if (row.attempts >= MAX_ATTEMPTS) return { ok: false, error: 'attempts' };
  if (new Date(row.expires_at).getTime() < Date.now()) return { ok: false, error: 'expired' };
  const expected = Buffer.from(row.code_hash, 'hex');
  const given = Buffer.from(hashCode(email, purpose, code), 'hex');
  if (code.length !== 6 || !crypto.timingSafeEqual(expected, given)) {
    const attempts = row.attempts + 1;
    await query(`update auth_codes set attempts = $2 where id = $1`, [row.id, attempts]);
    return { ok: false, error: attempts >= MAX_ATTEMPTS ? 'attempts' : 'invalid' };
  }
  const consumed = await query(`update auth_codes set consumed_at = now() where id = $1 and consumed_at is null returning id`, [row.id]);
  if (!consumed.length) return { ok: false, error: 'expired' };
  return { ok: true, payload: row.payload };
}
