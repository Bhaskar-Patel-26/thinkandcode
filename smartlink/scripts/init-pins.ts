import 'dotenv/config';
import prisma from '../../lib/prisma';

async function main() {
  const cards = await prisma.sLCard.findMany();
  for (const card of cards) {
    if (!card.activationPin) {
      await prisma.sLCard.update({
        where: { id: card.id },
        data: {
          activationPin: '849201',
          planTier: card.planTier || 'TIER_299',
        },
      });
      console.log(`Updated card ${card.internalCode} with activationPin: 849201`);
    } else {
      console.log(`Card ${card.internalCode} already has activationPin: ${card.activationPin}`);
    }
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
