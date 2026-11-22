import 'dotenv/config';
import prisma from '../../lib/prisma';

// ============================================================================
// 📝 CONFIGURE TABLES TO CLEAR HERE
// ----------------------------------------------------------------------------
// Add any table names you want to clear into this list, e.g.:
//   ['SLFeedback']
//   ['SLFeedback', 'SLScanEvent']
//   ['SLCard', 'SLPage', 'SLBusiness']
//   ['ALL']  <- To wipe all SmartLink tables
//
// You can also pass table names via command line arguments, e.g.:
//   npm run clear:data SLFeedback SLScanEvent
//   npx tsx smartlink/scripts/clear-data.ts SLFeedback
// ============================================================================
const TABLES_TO_CLEAR: string[] = [
  // 👈 Add your table names here
];

// Available SmartLink Tables (ordered safely for foreign key dependencies)
const ALL_SMARTLINK_TABLES: { key: string; model: string; tableName: string; label: string }[] = [
  { key: 'slfeedback', model: 'sLFeedback', tableName: 'SLFeedback', label: 'Review Shield Feedback' },
  { key: 'slinteractionevent', model: 'sLInteractionEvent', tableName: 'SLInteractionEvent', label: 'Page Button Click Events' },
  { key: 'slscanevent', model: 'sLScanEvent', tableName: 'SLScanEvent', label: 'NFC & QR Scan Traffic' },
  { key: 'slauditlog', model: 'sLAuditLog', tableName: 'SLAuditLog', label: 'System Audit Logs' },
  { key: 'slcardassignment', model: 'sLCardAssignment', tableName: 'SLCardAssignment', label: 'Hardware Assignments' },
  { key: 'slpagemodule', model: 'sLPageModule', tableName: 'SLPageModule', label: 'Landing Page Modules' },
  { key: 'slpage', model: 'sLPage', tableName: 'SLPage', label: 'Branded Landing Pages' },
  { key: 'slcard', model: 'sLCard', tableName: 'SLCard', label: 'Physical Cards & Stands' },
  { key: 'slbusinessmembership', model: 'sLBusinessMembership', tableName: 'SLBusinessMembership', label: 'Business Memberships' },
  { key: 'slbusiness', model: 'sLBusiness', tableName: 'SLBusiness', label: 'Business Profiles' },
  { key: 'sluser', model: 'sLUser', tableName: 'SLUser', label: 'User Accounts' },
];

// Convenient shorthand aliases
const ALIASES: Record<string, string> = {
  feedback: 'slfeedback',
  feedbacks: 'slfeedback',
  scans: 'slscanevent',
  scanevents: 'slscanevent',
  cards: 'slcard',
  pages: 'slpage',
  modules: 'slpagemodule',
  businesses: 'slbusiness',
  users: 'sluser',
  logs: 'slauditlog',
  assignments: 'slcardassignment',
};

async function main() {
  const cliArgs = process.argv.slice(2);
  const targets = (cliArgs.length > 0 ? cliArgs : TABLES_TO_CLEAR).map((t) => t.trim().toLowerCase());

  if (targets.length === 0) {
    console.log('\n===============================================================');
    console.log('⚠️  NO TABLES SPECIFIED TO CLEAR');
    console.log('===============================================================');
    console.log('You can specify tables in two ways:');
    console.log('1. Edit TABLES_TO_CLEAR list in "smartlink/scripts/clear-data.ts"');
    console.log('2. Pass table names in terminal command, e.g.:\n');
    console.log('   npm run clear:data SLFeedback SLScanEvent');
    console.log('   npx tsx smartlink/scripts/clear-data.ts SLFeedback');
    console.log('   npx tsx smartlink/scripts/clear-data.ts all\n');
    console.log('Available SmartLink Tables:');
    ALL_SMARTLINK_TABLES.forEach((t) => {
      console.log(` - ${t.tableName.padEnd(22)} (${t.label})`);
    });
    console.log('===============================================================\n');
    process.exit(0);
  }

  const isAll = targets.includes('all');
  const tablesToProcess = isAll
    ? ALL_SMARTLINK_TABLES
    : ALL_SMARTLINK_TABLES.filter((t) => {
        const normalized = t.key.toLowerCase();
        return targets.some((arg) => {
          const resolved = ALIASES[arg] || arg;
          return resolved === normalized || resolved === t.tableName.toLowerCase();
        });
      });

  if (tablesToProcess.length === 0) {
    console.error(`❌ None of the specified tables matched known SmartLink tables: ${targets.join(', ')}`);
    process.exit(1);
  }

  console.log('\n===============================================================');
  console.log(`🧹 CLEARING SMARTLINK TABLE DATA (${tablesToProcess.length} table(s))...`);
  console.log('===============================================================');

  for (const table of tablesToProcess) {
    try {
      // 1. Get count before delete
      const modelDelegate = (prisma as any)[table.model];
      const countBefore = modelDelegate ? await modelDelegate.count() : 'unknown';

      // 2. Truncate table with cascade to safely clear child relationships
      await prisma.$executeRawUnsafe(`TRUNCATE TABLE "${table.tableName}" CASCADE;`);

      console.log(`✅ [${table.tableName}] cleared successfully. (Deleted: ${countBefore} records)`);
    } catch (err: any) {
      console.error(`⚠️ Failed to clear ${table.tableName}:`, err.message || err);
    }
  }

  console.log('===============================================================');
  console.log('✨ Data clearing completed successfully.\n');
}

main()
  .then(async () => {
    await prisma.$disconnect();
    process.exit(0);
  })
  .catch(async (err) => {
    console.error('❌ Error during data clearing:', err);
    await prisma.$disconnect();
    process.exit(1);
  });
