import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import prisma from '../../lib/prisma';

interface BackupFile {
  meta: {
    version: number;
    backedUpAt: string;
    baseUrl?: string;
    includesAnalytics?: boolean;
  };
  data: {
    users?: any[];
    businesses?: any[];
    memberships?: any[];
    pages?: any[];
    pageModules?: any[];
    cards?: any[];
    cardAssignments?: any[];
    feedbacks?: any[];
    scanEvents?: any[];
    interactionEvents?: any[];
    auditLogs?: any[];
  };
}

function findLatestBackupFile(): string | null {
  const rootDir = path.resolve(process.cwd(), 'backups', 'smartlink');
  if (!fs.existsSync(rootDir)) return null;

  const entries = fs
    .readdirSync(rootDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort()
    .reverse();

  for (const dir of entries) {
    const candidate = path.join(rootDir, dir, 'smartlink-full-backup.json');
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  return null;
}

function toDate(value: unknown): Date {
  if (value instanceof Date) return value;
  if (typeof value === 'string' || typeof value === 'number') {
    const parsed = new Date(value);
    if (!Number.isNaN(parsed.getTime())) return parsed;
  }
  return new Date();
}

async function main() {
  const args = process.argv.slice(2);
  const cardsOnly = args.includes('--cards-only');
  const fileArg = args.find((a) => !a.startsWith('--'));

  const resolvedPath = fileArg
    ? path.resolve(process.cwd(), fileArg)
    : findLatestBackupFile();

  if (!resolvedPath || !fs.existsSync(resolvedPath)) {
    console.error('\n❌ Backup file not found.');
    console.error('Usage: npm run restore:smartlink -- <path-to-smartlink-full-backup.json>');
    console.error('Optional flag: --cards-only (restores only SLCard tokens/PINs/routing)\n');
    process.exit(1);
  }

  const raw = fs.readFileSync(resolvedPath, 'utf8');
  const backup: BackupFile = JSON.parse(raw);

  if (!backup?.data) {
    console.error('❌ Invalid backup file format.');
    process.exit(1);
  }

  console.log('\n================================================');
  console.log('♻️  RESTORING SMARTLINK DATA FROM BACKUP');
  console.log('================================================');
  console.log(`Source file: ${path.relative(process.cwd(), resolvedPath)}`);
  console.log(`Backed up:   ${backup.meta?.backedUpAt || 'unknown'}`);
  console.log(`Mode:        ${cardsOnly ? 'Cards Only (--cards-only)' : 'Full Disaster Recovery'}\n`);

  const userIdMap = new Map<string, string>();
  const businessIdMap = new Map<string, string>();
  const pageIdMap = new Map<string, string>();
  const cardIdMap = new Map<string, string>();

  if (!cardsOnly) {
    // 1. Restore Users
    const users = backup.data.users ?? [];
    for (const u of users) {
      const existing = await prisma.sLUser.findFirst({
        where: { OR: [{ id: u.id }, { email: u.email }] },
      });
      if (existing) {
        await prisma.sLUser.update({
          where: { id: existing.id },
          data: {
            email: u.email,
            passwordHash: u.passwordHash,
            name: u.name,
            role: u.role,
            isActive: u.isActive,
          },
        });
        userIdMap.set(u.id, existing.id);
      } else {
        const created = await prisma.sLUser.create({
          data: {
            id: u.id,
            email: u.email,
            passwordHash: u.passwordHash,
            name: u.name,
            role: u.role,
            isActive: u.isActive,
            createdAt: toDate(u.createdAt),
          },
        });
        userIdMap.set(u.id, created.id);
      }
    }
    console.log(`✅ Users restored:           ${users.length}`);

    // 2. Restore Businesses
    const businesses = backup.data.businesses ?? [];
    for (const b of businesses) {
      const existing = await prisma.sLBusiness.findFirst({
        where: { OR: [{ id: b.id }, { slug: b.slug }] },
      });
      if (existing) {
        await prisma.sLBusiness.update({
          where: { id: existing.id },
          data: {
            name: b.name,
            slug: b.slug,
            logoUrl: b.logoUrl ?? null,
            status: b.status,
            planTier: b.planTier,
          },
        });
        businessIdMap.set(b.id, existing.id);
      } else {
        const created = await prisma.sLBusiness.create({
          data: {
            id: b.id,
            name: b.name,
            slug: b.slug,
            logoUrl: b.logoUrl ?? null,
            status: b.status,
            planTier: b.planTier,
            createdAt: toDate(b.createdAt),
          },
        });
        businessIdMap.set(b.id, created.id);
      }
    }
    console.log(`✅ Businesses restored:      ${businesses.length}`);

    // 3. Restore Business Memberships
    const memberships = backup.data.memberships ?? [];
    for (const m of memberships) {
      const userId = userIdMap.get(m.userId) ?? m.userId;
      const businessId = businessIdMap.get(m.businessId) ?? m.businessId;
      await prisma.sLBusinessMembership.upsert({
        where: {
          userId_businessId: { userId, businessId },
        },
        update: { role: m.role },
        create: {
          id: m.id,
          userId,
          businessId,
          role: m.role,
          createdAt: toDate(m.createdAt),
        },
      });
    }
    console.log(`✅ Memberships restored:     ${memberships.length}`);

    // 4. Restore Landing Pages
    const pages = backup.data.pages ?? [];
    for (const p of pages) {
      const businessId = businessIdMap.get(p.businessId) ?? p.businessId;
      const existing = await prisma.sLPage.findFirst({
        where: { OR: [{ id: p.id }, { slug: p.slug }] },
      });
      if (existing) {
        await prisma.sLPage.update({
          where: { id: existing.id },
          data: {
            businessId,
            slug: p.slug,
            title: p.title,
            description: p.description ?? null,
            logoUrl: p.logoUrl ?? null,
            profileImageUrl: p.profileImageUrl ?? null,
            coverImageUrl: p.coverImageUrl ?? null,
            themeColor: p.themeColor,
            backgroundColor: p.backgroundColor,
            buttonStyle: p.buttonStyle,
            isPublished: p.isPublished,
          },
        });
        pageIdMap.set(p.id, existing.id);
      } else {
        const created = await prisma.sLPage.create({
          data: {
            id: p.id,
            businessId,
            slug: p.slug,
            title: p.title,
            description: p.description ?? null,
            logoUrl: p.logoUrl ?? null,
            profileImageUrl: p.profileImageUrl ?? null,
            coverImageUrl: p.coverImageUrl ?? null,
            themeColor: p.themeColor,
            backgroundColor: p.backgroundColor,
            buttonStyle: p.buttonStyle,
            isPublished: p.isPublished,
            createdAt: toDate(p.createdAt),
          },
        });
        pageIdMap.set(p.id, created.id);
      }
    }
    console.log(`✅ Landing Pages restored:   ${pages.length}`);

    // 5. Restore Page Modules
    const pageModules = backup.data.pageModules ?? [];
    for (const mod of pageModules) {
      const pageId = pageIdMap.get(mod.pageId) ?? mod.pageId;
      await prisma.sLPageModule.upsert({
        where: { id: mod.id },
        update: {
          pageId,
          type: mod.type,
          title: mod.title,
          subtitle: mod.subtitle ?? null,
          configJson: mod.configJson ?? {},
          order: mod.order ?? 0,
          isVisible: mod.isVisible ?? true,
        },
        create: {
          id: mod.id,
          pageId,
          type: mod.type,
          title: mod.title,
          subtitle: mod.subtitle ?? null,
          configJson: mod.configJson ?? {},
          order: mod.order ?? 0,
          isVisible: mod.isVisible ?? true,
          createdAt: toDate(mod.createdAt),
        },
      });
    }
    console.log(`✅ Page Modules restored:    ${pageModules.length}`);
  }

  // 6. Restore Cards (Always restores exact printed publicToken & activationPin)
  const cards = backup.data.cards ?? [];
  for (const c of cards) {
    const mappedBusinessId = c.businessId ? (businessIdMap.get(c.businessId) ?? c.businessId) : null;
    const mappedLandingPageId = c.landingPageId ? (pageIdMap.get(c.landingPageId) ?? c.landingPageId) : null;

    // In --cards-only mode, verify referenced business/page exist before linking FK
    const safeBusinessId =
      cardsOnly && mappedBusinessId
        ? (await prisma.sLBusiness.findUnique({ where: { id: mappedBusinessId }, select: { id: true } }))?.id ?? null
        : mappedBusinessId;
    const safeLandingPageId =
      cardsOnly && mappedLandingPageId
        ? (await prisma.sLPage.findUnique({ where: { id: mappedLandingPageId }, select: { id: true } }))?.id ?? null
        : mappedLandingPageId;

    const existing = await prisma.sLCard.findFirst({
      where: {
        OR: [{ id: c.id }, { internalCode: c.internalCode }, { publicToken: c.publicToken }],
      },
    });

    if (existing) {
      await prisma.sLCard.update({
        where: { id: existing.id },
        data: {
          internalCode: c.internalCode,
          publicToken: c.publicToken,
          planTier: c.planTier,
          activationPin: c.activationPin ?? null,
          editPasswordHash: c.editPasswordHash ?? null,
          physicalStatus: c.physicalStatus,
          assignmentStatus: safeBusinessId ? c.assignmentStatus : 'UNASSIGNED',
          businessId: safeBusinessId,
          activeMode: safeLandingPageId ? c.activeMode : 'DIRECT',
          directUrl: c.directUrl ?? null,
          landingPageId: safeLandingPageId,
          notes: c.notes ?? null,
        },
      });
      cardIdMap.set(c.id, existing.id);
    } else {
      const created = await prisma.sLCard.create({
        data: {
          id: c.id,
          internalCode: c.internalCode,
          publicToken: c.publicToken,
          planTier: c.planTier,
          activationPin: c.activationPin ?? null,
          editPasswordHash: c.editPasswordHash ?? null,
          physicalStatus: c.physicalStatus,
          assignmentStatus: safeBusinessId ? c.assignmentStatus : 'UNASSIGNED',
          businessId: safeBusinessId,
          activeMode: safeLandingPageId ? c.activeMode : 'DIRECT',
          directUrl: c.directUrl ?? null,
          landingPageId: safeLandingPageId,
          notes: c.notes ?? null,
          createdAt: toDate(c.createdAt),
        },
      });
      cardIdMap.set(c.id, created.id);
    }
  }
  console.log(`✅ Cards restored:           ${cards.length}`);

  if (!cardsOnly) {
    // 7. Restore Card Assignments
    const assignments = backup.data.cardAssignments ?? [];
    for (const a of assignments) {
      await prisma.sLCardAssignment.upsert({
        where: { id: a.id },
        update: {
          cardId: cardIdMap.get(a.cardId) ?? a.cardId,
          businessId: businessIdMap.get(a.businessId) ?? a.businessId,
          assignedByUserId: userIdMap.get(a.assignedByUserId) ?? a.assignedByUserId,
          assignedAt: toDate(a.assignedAt),
          unassignedAt: a.unassignedAt ? toDate(a.unassignedAt) : null,
          notes: a.notes ?? null,
        },
        create: {
          id: a.id,
          cardId: cardIdMap.get(a.cardId) ?? a.cardId,
          businessId: businessIdMap.get(a.businessId) ?? a.businessId,
          assignedByUserId: userIdMap.get(a.assignedByUserId) ?? a.assignedByUserId,
          assignedAt: toDate(a.assignedAt),
          unassignedAt: a.unassignedAt ? toDate(a.unassignedAt) : null,
          notes: a.notes ?? null,
        },
      });
    }
    console.log(`✅ Card Assignments restored: ${assignments.length}`);

    // 8. Restore Feedbacks
    const feedbacks = backup.data.feedbacks ?? [];
    for (const f of feedbacks) {
      await prisma.sLFeedback.upsert({
        where: { id: f.id },
        update: {
          businessId: businessIdMap.get(f.businessId) ?? f.businessId,
          pageId: f.pageId ? (pageIdMap.get(f.pageId) ?? f.pageId) : null,
          rating: f.rating,
          feedback: f.feedback,
          customerName: f.customerName ?? null,
          customerPhone: f.customerPhone ?? null,
          customerEmail: f.customerEmail ?? null,
          status: f.status,
        },
        create: {
          id: f.id,
          businessId: businessIdMap.get(f.businessId) ?? f.businessId,
          pageId: f.pageId ? (pageIdMap.get(f.pageId) ?? f.pageId) : null,
          rating: f.rating,
          feedback: f.feedback,
          customerName: f.customerName ?? null,
          customerPhone: f.customerPhone ?? null,
          customerEmail: f.customerEmail ?? null,
          status: f.status,
          createdAt: toDate(f.createdAt),
        },
      });
    }
    console.log(`✅ Feedbacks restored:       ${feedbacks.length}`);

    // 9. Restore Scan Events
    const scanEvents = backup.data.scanEvents ?? [];
    for (const s of scanEvents) {
      await prisma.sLScanEvent.upsert({
        where: { id: s.id },
        update: {},
        create: {
          id: s.id,
          cardId: cardIdMap.get(s.cardId) ?? s.cardId,
          businessId: s.businessId ? (businessIdMap.get(s.businessId) ?? s.businessId) : null,
          source: s.source,
          ipHash: s.ipHash ?? null,
          userAgent: s.userAgent ?? null,
          deviceCategory: s.deviceCategory ?? null,
          browserCategory: s.browserCategory ?? null,
          osCategory: s.osCategory ?? null,
          referrer: s.referrer ?? null,
          isBot: Boolean(s.isBot),
          createdAt: toDate(s.createdAt),
        },
      });
    }
    console.log(`✅ Scan Events restored:     ${scanEvents.length}`);

    // 10. Restore Interaction Events
    const interactionEvents = backup.data.interactionEvents ?? [];
    for (const ev of interactionEvents) {
      await prisma.sLInteractionEvent.upsert({
        where: { id: ev.id },
        update: {},
        create: {
          id: ev.id,
          pageId: pageIdMap.get(ev.pageId) ?? ev.pageId,
          moduleType: ev.moduleType ?? null,
          buttonLabel: ev.buttonLabel ?? null,
          ipHash: ev.ipHash ?? null,
          deviceCategory: ev.deviceCategory ?? null,
          createdAt: toDate(ev.createdAt),
        },
      });
    }
    console.log(`✅ Interactions restored:    ${interactionEvents.length}`);

    // 11. Restore Audit Logs
    const auditLogs = backup.data.auditLogs ?? [];
    for (const log of auditLogs) {
      await prisma.sLAuditLog.upsert({
        where: { id: log.id },
        update: {},
        create: {
          id: log.id,
          userId: log.userId ? (userIdMap.get(log.userId) ?? log.userId) : null,
          businessId: log.businessId ? (businessIdMap.get(log.businessId) ?? log.businessId) : null,
          action: log.action,
          entityType: log.entityType,
          entityId: log.entityId,
          ...(log.metadataJson !== null && log.metadataJson !== undefined
            ? { metadataJson: log.metadataJson }
            : {}),
          createdAt: toDate(log.createdAt),
        },
      });
    }
    console.log(`✅ Audit Logs restored:      ${auditLogs.length}`);
  }

  console.log('\n✨ Restore completed successfully! All printed QR/NFC links are active.');
  console.log('================================================\n');
}

main()
  .then(async () => {
    await prisma.$disconnect();
    process.exit(0);
  })
  .catch(async (err) => {
    console.error('❌ Restore failed:', err);
    await prisma.$disconnect();
    process.exit(1);
  });
