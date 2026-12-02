/**
 * Database access. One small interface over two drivers:
 * - DATABASE_URL set  -> postgres.js (Supabase in production; use the transaction pooler URL)
 * - DATABASE_URL unset -> PGlite, an embedded Postgres persisted to ~/.reject2value-dev/pglite (zero-setup local dev;
 *   kept outside the project so the dev server's file watcher ignores it; override with PGLITE_DIR)
 * Migrations in db/migrations/*.sql run automatically on first use.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export type Row = Record<string, unknown>;
type Runner = <T = Row>(text: string, params?: unknown[]) => Promise<T[]>;
/** Inside a transaction: the query runner plus a multi-statement exec bound to the same transaction. */
export type TxRunner = Runner & { exec: (sql: string) => Promise<void> };

interface Driver {
  query: Runner;
  exec: (sql: string) => Promise<void>;
  tx: <T>(fn: (q: TxRunner) => Promise<T>) => Promise<T>;
  kind: 'postgres' | 'pglite';
}

const g = globalThis as unknown as { __r2vDriver?: Promise<Driver>; __r2vReady?: Promise<void> };

const JSON_VALUE = Symbol.for('r2v.json');
export interface JsonParam { readonly [JSON_VALUE]: unknown }
/** Mark a value for a json/jsonb column. Always pass JSON through this, never a pre-stringified string:
 *  postgres.js serialises jsonb parameters itself (a string would be stored as a JSON string), PGlite does not. */
export function json(value: unknown): JsonParam {
  return { [JSON_VALUE]: value } as JsonParam;
}
const isJson = (p: unknown): p is JsonParam => typeof p === 'object' && p !== null && JSON_VALUE in p;

/** Production on Vercel must use Postgres: the embedded database needs a writable disk. */
export function assertDbConfig(env: Record<string, string | undefined> = process.env): void {
  if (env.VERCEL && !env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not set: add your Supabase transaction-pooler URL in Vercel → Settings → Environment Variables');
  }
}

async function makeDriver(): Promise<Driver> {
  assertDbConfig();
  const url = process.env.DATABASE_URL;
  if (url) {
    const { default: postgres } = await import('postgres');
    const sql = postgres(url, { prepare: false, max: Number(process.env.DB_POOL_MAX ?? 5), idle_timeout: 20, connect_timeout: 15, onnotice: () => {} });
    // postgres.js rejects undefined and JSON-encodes jsonb parameters itself
    const prep = (s: typeof sql, params: unknown[]) =>
      params.map((p) => (p === undefined ? null : isJson(p) ? s.json(p[JSON_VALUE] as never) : p));
    const run = (s: typeof sql): Runner => async <T,>(text: string, params: unknown[] = []) =>
      (await s.unsafe(text, prep(s, params) as never[])) as unknown as T[];
    return {
      kind: 'postgres',
      query: run(sql),
      exec: async (text) => { await sql.unsafe(text); },
      tx: (fn) => sql.begin((t) => {
        const tt = t as unknown as typeof sql;
        return fn(Object.assign(run(tt), { exec: async (text: string) => { await tt.unsafe(text); } }));
      }) as never,
    };
  }
  const { PGlite } = await import('@electric-sql/pglite');
  const dir = process.env.PGLITE_DIR || path.join(os.homedir(), '.reject2value-dev', 'pglite');
  if (!dir.startsWith('memory://')) fs.mkdirSync(dir, { recursive: true });
  const db = dir.startsWith('memory://') ? new PGlite() : new PGlite(dir);
  await db.waitReady;
  const prep = (params: unknown[]) => params.map((p) => (p === undefined ? null : isJson(p) ? JSON.stringify(p[JSON_VALUE]) : p));
  const run = (d: { query: typeof db.query }): Runner => async <T,>(text: string, params: unknown[] = []) =>
    (await d.query<T>(text, prep(params))).rows;
  return {
    kind: 'pglite',
    query: run(db),
    exec: async (text) => { await db.exec(text); },
    tx: (fn) => db.transaction((t) => fn(Object.assign(run(t), { exec: async (text: string) => { await t.exec(text); } }))),
  };
}

function driver(): Promise<Driver> {
  if (!g.__r2vDriver) g.__r2vDriver = makeDriver();
  return g.__r2vDriver;
}

const MIGRATIONS_DIR = path.join(process.cwd(), 'db', 'migrations');

/** Apply pending migrations. Safe to call repeatedly and from concurrent cold starts.
 *  When everything is already applied (every start after the first) this costs a single query. */
export async function migrate(): Promise<void> {
  const d = await driver();
  const files = fs.readdirSync(MIGRATIONS_DIR).filter((f) => f.endsWith('.sql')).sort();
  let applied = new Set<string>();
  try {
    applied = new Set((await d.query<{ name: string }>(`select name from schema_migrations`)).map((r) => r.name));
  } catch { /* first start: the table does not exist yet */ }
  if (files.every((f) => applied.has(f))) return;
  await d.exec(`create table if not exists schema_migrations (name text primary key, applied_at timestamptz not null default now())`);
  for (const name of files) {
    if (applied.has(name)) continue;
    const sql = fs.readFileSync(path.join(MIGRATIONS_DIR, name), 'utf8');
    await d.tx(async (q) => {
      if (d.kind === 'postgres') await q(`select pg_advisory_xact_lock(4202611)`);
      const done = await q(`select 1 from schema_migrations where name = $1`, [name]);
      if (done.length) return;
      await q.exec(sql);
      await q(`insert into schema_migrations (name) values ($1) on conflict do nothing`, [name]);
    });
  }
}

type Hook = () => Promise<void>;
const readyHooks: Hook[] = [];
/** Register work that runs once after migrations (e.g. demo seeding). */
export function onReady(h: Hook) { readyHooks.push(h); }

async function ready(): Promise<Driver> {
  const d = await driver();
  if (!g.__r2vReady) {
    g.__r2vReady = (async () => {
      await migrate();
      for (const h of readyHooks) await h();
    })().catch((e) => { g.__r2vReady = undefined; throw e; });
  }
  await g.__r2vReady;
  return d;
}

export async function query<T = Row>(text: string, params: unknown[] = []): Promise<T[]> {
  const d = await ready();
  return d.query<T>(text, params);
}

export async function one<T = Row>(text: string, params: unknown[] = []): Promise<T | null> {
  const rows = await query<T>(text, params);
  return rows[0] ?? null;
}

export async function tx<T>(fn: (q: TxRunner) => Promise<T>): Promise<T> {
  const d = await ready();
  return d.tx(fn);
}

export async function dbKind(): Promise<'postgres' | 'pglite'> {
  return (await driver()).kind;
}
