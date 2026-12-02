/** Runs once when a server instance starts: creates the first team account from ADMIN_EMAIL/ADMIN_PASSWORD
 *  and seeds demo data into an empty database (AUTO_SEED=false disables the demo data). */
export async function register() {
  if (process.env.NEXT_RUNTIME !== 'nodejs' || process.env.NEXT_PHASE === 'phase-production-build') return;
  try {
    const { ensureAdminFromEnv } = await import('./lib/auth/accounts');
    await ensureAdminFromEnv();
  } catch (e) {
    console.error('[admin] skipped:', (e as Error).message);
  }
  if (process.env.AUTO_SEED === 'false') return;
  try {
    const { seedIfNeeded } = await import('./lib/data/seed');
    await seedIfNeeded();
  } catch (e) {
    console.error('[seed] skipped:', (e as Error).message);
  }
}
