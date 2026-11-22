import 'dotenv/config';
import prisma from '../../lib/prisma';

async function main() {
  const cards = await prisma.sLCard.findMany({
    include: { business: true },
  });
  console.log(JSON.stringify(cards, null, 2));
}

main().finally(() => prisma.$disconnect());
