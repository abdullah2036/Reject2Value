/** npm run seed            → add demo data (if none exists)
 *  npm run seed -- --reset → remove all demo data (real accounts are untouched) */
import { seedDemo, resetDemo } from '../lib/data/seed';

(async () => {
  if (process.argv.includes('--reset')) {
    await resetDemo();
    console.log('demo data removed');
  } else {
    console.log((await seedDemo({ force: true })) ? 'demo data created' : 'demo data already present');
  }
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
