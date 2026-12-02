/** npm run create-admin -- <email> "<name>" "<password>"   (team accounts are invite-only) */
import { createAdmin } from '../lib/auth/accounts';

(async () => {
  process.env.AUTO_SEED = process.env.AUTO_SEED ?? 'false';
  const [email, name, password] = process.argv.slice(2);
  if (!email || !name || !password) {
    console.error('usage: npm run create-admin -- <email> "<name>" "<password (10+ chars)>"');
    process.exit(1);
  }
  await createAdmin(email, name, password);
  console.log(`team account ready: ${email.trim().toLowerCase()}`);
  process.exit(0);
})().catch((e) => { console.error(e.message || e); process.exit(1); });
