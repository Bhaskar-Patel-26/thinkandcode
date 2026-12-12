import prisma from '../../lib/prisma';
import { UserRole } from '../types/auth';

export async function findBusinessById(id: string) {
  return prisma.sLBusiness.findUnique({
    where: { id },
    include: {
      _count: {
        select: {
          cards: true,
          pages: true,
          memberships: true,
        },
      },
    },
  });
}

export async function findBusinessBySlug(slug: string) {
  return prisma.sLBusiness.findUnique({
    where: { slug: slug.toLowerCase().trim() },
  });
}

export async function listAllBusinesses() {
  return prisma.sLBusiness.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      _count: {
        select: {
          cards: true,
          pages: true,
          memberships: true,
        },
      },
    },
  });
}

export async function createBusiness(data: {
  name: string;
  slug: string;
  logoUrl?: string | null;
  planTier?: string;
  ownerUserId?: string;
}) {
  return prisma.$transaction(async (tx) => {
    const business = await tx.sLBusiness.create({
      data: {
        name: data.name,
        slug: data.slug.toLowerCase().trim(),
        logoUrl: data.logoUrl,
        ...(data.planTier ? { planTier: data.planTier } : {}),
      },
    });

    if (data.ownerUserId) {
      await tx.sLBusinessMembership.create({
        data: {
          userId: data.ownerUserId,
          businessId: business.id,
          role: 'BUSINESS_OWNER',
        },
      });
    }

    return business;
  });
}

export async function updateBusinessStatus(id: string, status: 'ACTIVE' | 'SUSPENDED' | 'DEACTIVATED') {
  return prisma.sLBusiness.update({
    where: { id },
    data: { status },
  });
}

export async function getBusinessMembership(userId: string, businessId: string) {
  return prisma.sLBusinessMembership.findUnique({
    where: {
      userId_businessId: {
        userId,
        businessId,
      },
    },
    include: {
      business: true,
    },
  });
}
