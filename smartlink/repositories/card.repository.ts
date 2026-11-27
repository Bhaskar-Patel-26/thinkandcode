import prisma from '../../lib/prisma';
import { PhysicalStatus, AssignmentStatus, RedirectMode } from '../types/card';

export async function findCardByPublicToken(publicToken: string) {
  return prisma.sLCard.findUnique({
    where: { publicToken },
    include: {
      business: true,
      landingPage: {
        include: {
          modules: {
            where: { isVisible: true },
            orderBy: { order: 'asc' },
          },
        },
      },
    },
  });
}

export async function findCardByInternalCode(internalCode: string) {
  return prisma.sLCard.findUnique({
    where: { internalCode: internalCode.toUpperCase() },
    include: {
      business: true,
      assignments: {
        orderBy: { assignedAt: 'desc' },
        include: {
          assignedBy: {
            select: { name: true, email: true },
          },
        },
      },
    },
  });
}

export async function findCardById(id: string) {
  return prisma.sLCard.findUnique({
    where: { id },
    include: {
      business: true,
      landingPage: true,
      assignments: {
        orderBy: { assignedAt: 'desc' },
        include: {
          assignedBy: {
            select: { name: true, email: true },
          },
          business: {
            select: { name: true, slug: true },
          },
        },
      },
    },
  });
}

export async function listCardsByBusinessId(businessId: string) {
  return prisma.sLCard.findMany({
    where: { businessId },
    orderBy: { internalCode: 'asc' },
    include: {
      landingPage: {
        select: { id: true, title: true, slug: true },
      },
      business: {
        select: { id: true, name: true, planTier: true },
      },
      _count: {
        select: { scanEvents: true },
      },
    },
  });
}

export async function listAllCards() {
  return prisma.sLCard.findMany({
    orderBy: { internalCode: 'asc' },
    include: {
      business: {
        select: { id: true, name: true, slug: true },
      },
      landingPage: {
        select: { id: true, title: true, slug: true },
      },
      _count: {
        select: { scanEvents: true },
      },
    },
  });
}

export async function createCard(data: {
  internalCode: string;
  publicToken: string;
  activationPin?: string | null;
  planTier?: string;
  notes?: string | null;
}) {
  return prisma.sLCard.create({
    data: {
      internalCode: data.internalCode.toUpperCase(),
      publicToken: data.publicToken,
      activationPin: data.activationPin,
      planTier: data.planTier || 'TIER_299',
      physicalStatus: 'BLANK',
      assignmentStatus: 'UNASSIGNED',
      activeMode: 'DIRECT',
      notes: data.notes,
    },
  });
}

export async function updateCardPhysicalStatus(id: string, status: PhysicalStatus) {
  return prisma.sLCard.update({
    where: { id },
    data: { physicalStatus: status },
  });
}

export async function updateCardPlanTier(id: string, planTier: string) {
  const card = await prisma.sLCard.update({
    where: { id },
    data: { planTier },
  });

  if (card.businessId && (planTier === 'TIER_499' || planTier === 'TIER_999')) {
    await prisma.sLBusiness.update({
      where: { id: card.businessId },
      data: { planTier },
    });
  }

  return card;
}

export async function updateCardDestination(
  id: string,
  data: {
    activeMode: RedirectMode;
    directUrl?: string | null;
    landingPageId?: string | null;
  }
) {
  return prisma.sLCard.update({
    where: { id },
    data: {
      activeMode: data.activeMode,
      directUrl: data.directUrl,
      landingPageId: data.landingPageId,
    },
  });
}

export async function assignCardToBusiness(params: {
  cardId: string;
  businessId: string;
  assignedByUserId: string;
  notes?: string;
}) {
  return prisma.$transaction(async (tx) => {
    // 1. Close active assignment if any
    await tx.sLCardAssignment.updateMany({
      where: {
        cardId: params.cardId,
        unassignedAt: null,
      },
      data: {
        unassignedAt: new Date(),
      },
    });

    // 2. Create new assignment record
    const assignment = await tx.sLCardAssignment.create({
      data: {
        cardId: params.cardId,
        businessId: params.businessId,
        assignedByUserId: params.assignedByUserId,
        notes: params.notes,
      },
    });

    // 3. Update card's current business and status
    const updatedCard = await tx.sLCard.update({
      where: { id: params.cardId },
      data: {
        businessId: params.businessId,
        assignmentStatus: 'ASSIGNED',
      },
    });

    return { card: updatedCard, assignment };
  });
}

export async function unassignCard(params: {
  cardId: string;
  notes?: string;
}) {
  return prisma.$transaction(async (tx) => {
    await tx.sLCardAssignment.updateMany({
      where: {
        cardId: params.cardId,
        unassignedAt: null,
      },
      data: {
        unassignedAt: new Date(),
        notes: params.notes,
      },
    });

    return tx.sLCard.update({
      where: { id: params.cardId },
      data: {
        businessId: null,
        assignmentStatus: 'UNASSIGNED',
        directUrl: null,
        landingPageId: null,
      },
    });
  });
}

export async function activateCardByToken(params: {
  token: string;
  targetUrl: string;
  newPasswordHash?: string;
}) {
  return prisma.sLCard.update({
    where: { publicToken: params.token },
    data: {
      directUrl: params.targetUrl,
      activeMode: 'DIRECT',
      assignmentStatus: 'ASSIGNED',
      physicalStatus: 'VERIFIED',
      ...(params.newPasswordHash ? { editPasswordHash: params.newPasswordHash } : {}),
    },
  });
}
