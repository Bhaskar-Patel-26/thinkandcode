import 'dotenv/config';
import prisma from '../../lib/prisma';
import { hashPassword } from '../utils/crypto';

/**
 * Super Admin Seeding Script
 *
 * Reads ADMIN_Email and ADMIN_PASSWORD from .env, or takes CLI arguments:
 * Example:
 *   npm run seed:admin
 *   npx tsx smartlink/scripts/seed-admin.ts
 *   npx tsx smartlink/scripts/seed-admin.ts custom-admin@example.com MyPass123!
 */
async function main() {
  const args = process.argv.slice(2);
  const email = (args[0] || process.env.ADMIN_Email || 'admin@gmail.com').toLowerCase().trim();
  const password = args[1] || process.env.ADMIN_PASSWORD || 'admin@123';
  const name = args[2] || 'Super Admin';

  if (!email || !password) {
    console.error('❌ Error: Both email and password are required.');
    process.exit(1);
  }

  if (password.length < 6) {
    console.error('❌ Error: Password must be at least 6 characters long.');
    process.exit(1);
  }

  console.log(`⏳ Seeding Super Admin account: ${email}...`);

  const passwordHash = hashPassword(password);

  const admin = await prisma.sLUser.upsert({
    where: { email },
    update: {
      passwordHash,
      name,
      role: 'SUPER_ADMIN',
      isActive: true,
    },
    create: {
      email,
      passwordHash,
      name,
      role: 'SUPER_ADMIN',
      isActive: true,
    },
  });

  console.log('\n=========================================');
  console.log('✅ SUPER ADMIN CONFIGURED SUCCESSFULLY');
  console.log('=========================================');
  console.log(`ID:       ${admin.id}`);
  console.log(`Name:     ${admin.name}`);
  console.log(`Email:    ${admin.email}`);
  console.log(`Role:     ${admin.role}`);
  console.log(`Active:   ${admin.isActive ? 'YES' : 'NO'}`);
  console.log(`Password: ${password}`);
  console.log('Login at: /smartlink/login');
  console.log('=========================================\n');
}

main()
  .then(async () => {
    await prisma.$disconnect();
    process.exit(0);
  })
  .catch(async (err) => {
    console.error('❌ Failed to seed Super Admin:', err);
    await prisma.$disconnect();
    process.exit(1);
  });
