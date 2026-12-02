/** Deployment self-check: which settings are present (yes/no only, never values) and whether the database answers. */
import { query, dbKind } from '@/lib/db';
import { mailConfigured } from '@/lib/email/send';
import { loadModel } from '@/lib/ai/softSensor';

export async function healthReport() {
  const db = await dbKind();
  let dbOk = false, opportunities = 0, demo = false, teamAccount = false;
  try {
    const r = await query<{ opps: number; demo: boolean; team: boolean }>(
      `select (select count(*)::int from opportunities) as opps,
              exists (select 1 from users where is_demo) as demo,
              exists (select 1 from users where role = 'admin' and password_hash is not null) as team`);
    dbOk = true;
    opportunities = r[0].opps; demo = r[0].demo; teamAccount = r[0].team;
  } catch { /* reported as dbOk: false */ }
  return {
    ok: dbOk && (db === 'pglite' || mailConfigured()),
    db, dbOk,
    mail: mailConfigured(),
    sessionSecret: Boolean(process.env.SESSION_SECRET),
    appUrl: Boolean(process.env.APP_URL),
    teamEmail: Boolean(process.env.TEAM_EMAIL || process.env.GMAIL_USER),
    teamAccount, demoData: demo, opportunities,
    aiModel: loadModel() ? 'trained' : 'physics-baseline',
  };
}
