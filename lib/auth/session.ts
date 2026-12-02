/** Signed session cookie (HS256 JWT via jose). */
import { SignJWT, jwtVerify } from 'jose';

export type Role = 'owner' | 'partner' | 'admin';
export interface Session { uid: string; role: Role; name: string; org: string }

export const SESSION_COOKIE = 'rv_session';
const g = globalThis as unknown as { __r2vDevKey?: Uint8Array };

/** The server signing key (SESSION_SECRET). Required in production; local development and tests get a random
 *  key for the life of the process (signing in again after a restart is expected). */
export function serverSecret(): Uint8Array {
  const s = process.env.SESSION_SECRET;
  if (s) return new TextEncoder().encode(s);
  if (process.env.NODE_ENV === 'production') throw new Error('SESSION_SECRET is not set');
  if (!g.__r2vDevKey) g.__r2vDevKey = crypto.getRandomValues(new Uint8Array(32));
  return g.__r2vDevKey;
}
const secret = serverSecret;

export function sessionMaxAge(role: Role): number {
  return role === 'admin' ? 12 * 3600 : 30 * 24 * 3600;
}

export async function createSessionToken(s: Session): Promise<string> {
  return new SignJWT({ role: s.role, name: s.name, org: s.org })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(s.uid)
    .setIssuedAt()
    .setExpirationTime(Math.floor(Date.now() / 1000) + sessionMaxAge(s.role))
    .sign(secret());
}

export async function readSessionToken(token: string | undefined | null): Promise<Session | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret(), { algorithms: ['HS256'] });
    const role = payload.role as Role;
    if (!payload.sub || !['owner', 'partner', 'admin'].includes(role)) return null;
    return { uid: payload.sub, role, name: String(payload.name ?? ''), org: String(payload.org ?? '') };
  } catch {
    return null;
  }
}

export function cookieOptions(role: Role) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
    maxAge: sessionMaxAge(role),
  };
}
