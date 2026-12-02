/** npm run db:migrate — apply db/migrations/*.sql to DATABASE_URL (or local PGlite). */
import { migrate, dbKind } from '../lib/db';

(async () => {
  process.env.AUTO_SEED = 'false';
  await migrate();
  console.log(`migrations applied (${await dbKind()})`);
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
