import { seedDatabase } from '../src/lib/server/seed';

seedDatabase(process.argv.includes('--reset'));
console.log('Database seeded.');
