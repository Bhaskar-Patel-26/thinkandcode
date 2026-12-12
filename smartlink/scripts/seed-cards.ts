import 'dotenv/config';
import prisma from '../../lib/prisma';
import { generatePublicToken, generateActivationPin } from '../utils/crypto';

const BATCHES = [
  { prefix: 'TNN', count: 25, planTier: 'TIER_299', label: 'Starter (299)' },
  { prefix: 'FNN', count: 25, planTier: 'TIER_499', label: 'Pro Multi-Link (499)' },
  { prefix: 'NNN', count: 25, planTier: 'TIER_999', label: 'Growth Shield (999)' },
];

async function main() {
  console.log('\n=========================================');
  console.log('🚀 SEEDING 75 SMARTLINK HARDWARE CARDS');
  console.log('=========================================');

  let createdCount = 0;
  let skippedCount = 0;

  for (const batch of BATCHES) {
    console.log(`\n📦 Batch ${batch.prefix}-001 to ${batch.prefix}-025 (${batch.label})`);

    for (let i = 1; i <= batch.count; i++) {
      const internalCode = `${batch.prefix}-${String(i).padStart(3, '0')}`;

      const existing = await prisma.sLCard.findUnique({
        where: { internalCode },
        select: { id: true, internalCode: true },
      });

      if (existing) {
        skippedCount++;
        continue;
      }

      const card = await prisma.sLCard.create({
        data: {
          internalCode,
          publicToken: generatePublicToken(12),
          activationPin: generateActivationPin(),
          planTier: batch.planTier,
          physicalStatus: 'BLANK',
          assignmentStatus: 'UNASSIGNED',
          activeMode: 'DIRECT',
        },
      });

      createdCount++;
      console.log(` ✅ ${card.internalCode} | PIN: ${card.activationPin} | Token: ${card.publicToken}`);
    }
  }

  console.log('\n=========================================');
  console.log(`✨ Done! Created: ${createdCount} | Already existed: ${skippedCount}`);
  console.log('=========================================\n');
}

main()
  .then(async () => {
    await prisma.$disconnect();
    process.exit(0);
  })
  .catch(async (err) => {
    console.error('❌ Failed to seed cards:', err);
    await prisma.$disconnect();
    process.exit(1);
  });
