/** Account flows: passwordless sign-up/sign-in for plants and partners, password + code for the team. */
import bcrypt from 'bcryptjs';
import { query, one } from '@/lib/db';
import { sendLater } from '@/lib/email/send';
import { tpl } from '@/lib/email/templates';
import { serverLang } from '@/lib/i18n-server';
import { issueCode, verifyCode, normalizeEmail, isEmail, type Purpose } from './codes';
import type { Session } from './session';

export interface SignupInput { role: 'owner' | 'partner'; name: string; org: string; email: string; phone: string }
type Fail<E extends string> = { ok: false; error: E };

export async function startSignup(input: SignupInput, ip?: string | null): Promise<{ ok: true } | Fail<'invalid' | 'exists' | 'rate' | 'email' | 'mail_config'>> {
  const email = normalizeEmail(input.email);
  const name = String(input.name ?? '').trim().slice(0, 120);
  const org = String(input.org ?? '').trim().slice(0, 160);
  const phone = String(input.phone ?? '').replace(/[^\d+]/g, '').slice(0, 20);
  if (!['owner', 'partner'].includes(input.role) || !name || !org || !isEmail(email)) return { ok: false, error: 'invalid' };
  if (await one(`select 1 from users where email = $1`, [email])) return { ok: false, error: 'exists' };
  return issueCode(email, 'signup', { role: input.role, name, org, phone }, ip);
}

/** Sign-in for plants and companies: unknown emails, demo accounts and team accounts get a clear answer. */
export async function startLogin(rawEmail: string, ip?: string | null): Promise<{ ok: true } | Fail<'invalid' | 'not_found' | 'demo' | 'team' | 'rate' | 'email' | 'mail_config'>> {
  const email = normalizeEmail(rawEmail);
  if (!isEmail(email)) return { ok: false, error: 'invalid' };
  const u = await one<{ role: string; is_demo: boolean }>(`select role, is_demo from users where email = $1`, [email]);
  if (!u) return { ok: false, error: 'not_found' };
  if (u.is_demo) return { ok: false, error: 'demo' };
  if (u.role === 'admin') return { ok: false, error: 'team' };
  return issueCode(email, 'login', undefined, ip);
}

export async function startTeamLogin(rawEmail: string, password: string, ip?: string | null): Promise<{ ok: true } | Fail<'invalid' | 'rate' | 'email' | 'mail_config'>> {
  const email = normalizeEmail(rawEmail);
  const u = await one<{ password_hash: string | null; role: string }>(`select password_hash, role from users where email = $1`, [email]);
  // always run one bcrypt comparison so a wrong email takes as long as a wrong password
  const hash = u?.role === 'admin' && u.password_hash ? u.password_hash : DUMMY_HASH;
  const match = await bcrypt.compare(String(password ?? ''), hash);
  if (!match || hash === DUMMY_HASH) return { ok: false, error: 'invalid' };
  return issueCode(email, 'team', undefined, ip);
}

// bcrypt hash of a random value nobody knows: only used to equalise timing
const DUMMY_HASH = '$2b$12$f5at5WmWtsqnA4oSol289u6ue8e1X/2RTytsswY6gRte8VWwmFTaW';

interface UserRow { id: string; role: Session['role']; name: string; org_name: string; email: string }
const toSession = (u: UserRow): Session => ({ uid: u.id, role: u.role, name: u.name, org: u.org_name });

export async function completeVerification(
  rawEmail: string, purpose: Purpose, code: string,
): Promise<{ ok: true; session: Session; isNew: boolean } | Fail<'invalid' | 'expired' | 'attempts' | 'exists'>> {
  const email = normalizeEmail(rawEmail);
  const v = await verifyCode<{ role: 'owner' | 'partner'; name: string; org: string; phone: string }>(email, purpose, code);
  if (!v.ok) return v;
  if (purpose === 'signup') {
    const p = v.payload;
    const u = await one<UserRow>(
      `insert into users (email, name, org_name, phone, role, last_login_at, lang) values ($1, $2, $3, $4, $5, now(), $6)
       on conflict (email) do nothing returning id, role, name, org_name, email`,
      [email, p.name, p.org, p.phone, p.role, await serverLang()],
    );
    if (!u) return { ok: false, error: 'exists' };
    await sendLater(tpl.welcome(email, p.name, p.role));
    return { ok: true, session: toSession(u), isNew: true };
  }
  const u = await one<UserRow>(`update users set last_login_at = now(), lang = $2 where email = $1 returning id, role, name, org_name, email`, [email, await serverLang()]);
  if (!u || (purpose === 'team') !== (u.role === 'admin')) return { ok: false, error: 'invalid' };
  return { ok: true, session: toSession(u), isNew: false };
}

export async function createAdmin(rawEmail: string, name: string, password: string): Promise<void> {
  const email = normalizeEmail(rawEmail);
  if (!isEmail(email)) throw new Error('invalid email');
  if (String(password).length < 10) throw new Error('password must be at least 10 characters');
  const hash = await bcrypt.hash(password, 12);
  await query(
    `insert into users (email, name, org_name, role, password_hash, job_title) values ($1, $2, 'فريق Reject2Value', 'admin', $3, 'فريق Reject2Value')
     on conflict (email) do update set role = 'admin', password_hash = excluded.password_hash, name = excluded.name`,
    [email, name, hash],
  );
}

/** Create the first team account from ADMIN_EMAIL / ADMIN_PASSWORD (server start). Never overwrites an existing account. */
export async function ensureAdminFromEnv(): Promise<void> {
  const email = normalizeEmail(process.env.ADMIN_EMAIL ?? '');
  const password = process.env.ADMIN_PASSWORD ?? '';
  if (!email || !password) return;
  if (await one(`select 1 from users where email = $1`, [email])) return;
  await createAdmin(email, process.env.ADMIN_NAME || 'فريق Reject2Value', password);
  console.log(`[admin] team account created for ${email}`);
}
