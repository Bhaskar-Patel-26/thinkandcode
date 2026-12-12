import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import prisma from '../../lib/prisma';

function escapeCsv(value: unknown): string {
  if (value === null || value === undefined) return '';
  const str = String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function getTimestampSlug(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}_${pad(now.getHours())}-${pad(now.getMinutes())}-${pad(now.getSeconds())}`;
}

async function main() {
  const args = process.argv.slice(2);
  const skipAnalytics = args.includes('--skip-analytics');

  const rawBaseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://thinkandcode.in';
  const baseUrl = rawBaseUrl.replace(/\/+$/, '');

  console.log('\n================================================');
  console.log('💾 CREATING SMARTLINK DISASTER-RECOVERY BACKUP');
  console.log('================================================');
  console.log(`Base URL: ${baseUrl}`);
  if (skipAnalytics) {
    console.log('Mode: Core data only (--skip-analytics)');
  }

  const [
    users,
    businesses,
    memberships,
    pages,
    pageModules,
    cards,
    cardAssignments,
    feedbacks,
    scanEvents,
    interactionEvents,
    auditLogs,
  ] = await Promise.all([
    prisma.sLUser.findMany({ orderBy: { createdAt: 'asc' } }),
    prisma.sLBusiness.findMany({ orderBy: { createdAt: 'asc' } }),
    prisma.sLBusinessMembership.findMany({ orderBy: { createdAt: 'asc' } }),
    prisma.sLPage.findMany({ orderBy: { createdAt: 'asc' } }),
    prisma.sLPageModule.findMany({ orderBy: [{ pageId: 'asc' }, { order: 'asc' }] }),
    prisma.sLCard.findMany({ orderBy: { internalCode: 'asc' } }),
    prisma.sLCardAssignment.findMany({ orderBy: { assignedAt: 'asc' } }),
    prisma.sLFeedback.findMany({ orderBy: { createdAt: 'asc' } }),
    skipAnalytics ? Promise.resolve([]) : prisma.sLScanEvent.findMany({ orderBy: { createdAt: 'asc' } }),
    skipAnalytics ? Promise.resolve([]) : prisma.sLInteractionEvent.findMany({ orderBy: { createdAt: 'asc' } }),
    skipAnalytics ? Promise.resolve([]) : prisma.sLAuditLog.findMany({ orderBy: { createdAt: 'asc' } }),
  ]);

  const timestamp = getTimestampSlug();
  const backupDir = path.resolve(process.cwd(), 'backups', 'smartlink', timestamp);
  fs.mkdirSync(backupDir, { recursive: true });

  const backupPayload = {
    meta: {
      version: 1,
      backedUpAt: new Date().toISOString(),
      baseUrl,
      includesAnalytics: !skipAnalytics,
      counts: {
        users: users.length,
        businesses: businesses.length,
        memberships: memberships.length,
        pages: pages.length,
        pageModules: pageModules.length,
        cards: cards.length,
        cardAssignments: cardAssignments.length,
        feedbacks: feedbacks.length,
        scanEvents: scanEvents.length,
        interactionEvents: interactionEvents.length,
        auditLogs: auditLogs.length,
      },
    },
    data: {
      users,
      businesses,
      memberships,
      pages,
      pageModules,
      cards,
      cardAssignments,
      feedbacks,
      scanEvents,
      interactionEvents,
      auditLogs,
    },
  };

  const jsonPath = path.join(backupDir, 'smartlink-full-backup.json');
  fs.writeFileSync(jsonPath, JSON.stringify(backupPayload, null, 2), 'utf8');

  // Build printable / archival CSV sheet for all cards & exact QR/NFC URLs
  const businessMap = new Map(businesses.map((b) => [b.id, b.name]));
  const pageMap = new Map(pages.map((p) => [p.id, p.slug]));

  const csvHeaders = [
    'internalCode',
    'planTier',
    'publicToken',
    'activationPin',
    'qrUrl',
    'nfcUrl',
    'assignmentStatus',
    'physicalStatus',
    'activeMode',
    'businessName',
    'directUrl',
    'landingPageSlug',
  ];

  const csvRows = cards.map((card) =>
    [
      card.internalCode,
      card.planTier,
      card.publicToken,
      card.activationPin ?? '',
      `${baseUrl}/q/${card.publicToken}`,
      `${baseUrl}/n/${card.publicToken}`,
      card.assignmentStatus,
      card.physicalStatus,
      card.activeMode,
      card.businessId ? businessMap.get(card.businessId) ?? '' : '',
      card.directUrl ?? '',
      card.landingPageId ? pageMap.get(card.landingPageId) ?? '' : '',
    ]
      .map(escapeCsv)
      .join(',')
  );

  const csvContent = [csvHeaders.join(','), ...csvRows].join('\n');
  const csvPath = path.join(backupDir, 'cards-print-sheet.csv');
  fs.writeFileSync(csvPath, csvContent, 'utf8');

  console.log('\n📊 Backed up records:');
  console.log(`   - Cards (SLCard):           ${cards.length}`);
  console.log(`   - Users (SLUser):           ${users.length}`);
  console.log(`   - Businesses (SLBusiness):  ${businesses.length}`);
  console.log(`   - Memberships:              ${memberships.length}`);
  console.log(`   - Landing Pages (SLPage):   ${pages.length}`);
  console.log(`   - Page Modules:             ${pageModules.length}`);
  console.log(`   - Assignments:              ${cardAssignments.length}`);
  console.log(`   - Feedbacks:                ${feedbacks.length}`);
  if (!skipAnalytics) {
    console.log(`   - Scan Events:              ${scanEvents.length}`);
    console.log(`   - Interaction Events:       ${interactionEvents.length}`);
    console.log(`   - Audit Logs:               ${auditLogs.length}`);
  }

  const relativeJsonPath = path.relative(process.cwd(), jsonPath).replace(/\\/g, '/');
  const relativeCsvPath = path.relative(process.cwd(), csvPath).replace(/\\/g, '/');

  console.log('\n✅ Backup files created:');
  console.log(`   📄 Full DB Snapshot:  ${relativeJsonPath}`);
  console.log(`   🖨️  Card Print CSV:   ${relativeCsvPath}`);
  console.log('\n💡 Keep a copy in Google Drive / offline storage before printing!');
  console.log(`   To restore later: npm run restore:smartlink -- ${relativeJsonPath}`);
  console.log('================================================\n');
}

main()
  .then(async () => {
    await prisma.$disconnect();
    process.exit(0);
  })
  .catch(async (err) => {
    console.error('❌ Backup failed:', err);
    await prisma.$disconnect();
    process.exit(1);
  });
