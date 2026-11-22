import prisma from '../../lib/prisma';
import { ScanSource } from '../types/analytics';

export async function recordScanEvent(data: {
  cardId: string;
  businessId?: string | null;
  source: ScanSource;
  ipHash?: string | null;
  userAgent?: string | null;
  deviceCategory?: string | null;
  browserCategory?: string | null;
  osCategory?: string | null;
  referrer?: string | null;
  isBot?: boolean;
}) {
  return prisma.sLScanEvent.create({
    data: {
      cardId: data.cardId,
      businessId: data.businessId,
      source: data.source,
      ipHash: data.ipHash,
      userAgent: data.userAgent,
      deviceCategory: data.deviceCategory,
      browserCategory: data.browserCategory,
      osCategory: data.osCategory,
      referrer: data.referrer,
      isBot: data.isBot ?? false,
    },
  });
}

export async function recordInteractionEvent(data: {
  pageId: string;
  moduleType?: any;
  buttonLabel?: string;
  ipHash?: string;
  deviceCategory?: string;
}) {
  return prisma.sLInteractionEvent.create({
    data,
  });
}

export async function getBusinessAnalytics(businessId: string, days = 30) {
  const sinceDate = new Date();
  sinceDate.setDate(sinceDate.getDate() - days);

  const [totalScans, qrScans, nfcTaps, botScans, scans] = await Promise.all([
    prisma.sLScanEvent.count({
      where: { businessId, isBot: false, createdAt: { gte: sinceDate } },
    }),
    prisma.sLScanEvent.count({
      where: { businessId, source: 'QR', isBot: false, createdAt: { gte: sinceDate } },
    }),
    prisma.sLScanEvent.count({
      where: { businessId, source: 'NFC', isBot: false, createdAt: { gte: sinceDate } },
    }),
    prisma.sLScanEvent.count({
      where: { businessId, isBot: true, createdAt: { gte: sinceDate } },
    }),
    prisma.sLScanEvent.findMany({
      where: { businessId, isBot: false, createdAt: { gte: sinceDate } },
      select: {
        id: true,
        source: true,
        ipHash: true,
        deviceCategory: true,
        createdAt: true,
        card: {
          select: { internalCode: true },
        },
      },
      orderBy: { createdAt: 'desc' },
      take: 100,
    }),
  ]);

  // Unique visitor estimation (distinct ipHash)
  const uniqueIps = new Set(scans.map((s) => s.ipHash).filter(Boolean));

  return {
    totalScans,
    qrScans,
    nfcTaps,
    botScans,
    estimatedVisitors: uniqueIps.size,
    recentScans: scans.slice(0, 20).map((s) => ({
      id: s.id,
      internalCode: s.card.internalCode,
      source: s.source,
      deviceCategory: s.deviceCategory,
      createdAt: s.createdAt,
    })),
  };
}

export async function getGlobalPlatformAnalytics() {
  const [totalBusinesses, totalCards, assignedCards, totalScans, qrScans, nfcTaps] =
    await Promise.all([
      prisma.sLBusiness.count(),
      prisma.sLCard.count(),
      prisma.sLCard.count({ where: { assignmentStatus: 'ASSIGNED' } }),
      prisma.sLScanEvent.count({ where: { isBot: false } }),
      prisma.sLScanEvent.count({ where: { source: 'QR', isBot: false } }),
      prisma.sLScanEvent.count({ where: { source: 'NFC', isBot: false } }),
    ]);

  return {
    totalBusinesses,
    totalCards,
    assignedCards,
    totalScans,
    qrScans,
    nfcTaps,
  };
}
