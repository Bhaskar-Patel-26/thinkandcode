import prisma from '../../lib/prisma';
import { SavePageInput, SaveModuleInput } from '../validators/page.schema';

export async function findPageBySlug(slug: string) {
  return prisma.sLPage.findUnique({
    where: { slug: slug.toLowerCase().trim() },
    include: {
      business: {
        select: { id: true, name: true, logoUrl: true, status: true, planTier: true },
      },
      modules: {
        where: { isVisible: true },
        orderBy: { order: 'asc' },
      },
    },
  });
}

export async function findPageById(id: string) {
  return prisma.sLPage.findUnique({
    where: { id },
    include: {
      business: {
        select: { id: true, name: true, planTier: true },
      },
      modules: {
        orderBy: { order: 'asc' },
      },
      _count: {
        select: { cards: true, interactions: true },
      },
    },
  });
}

export async function listPagesByBusiness(businessId: string) {
  return prisma.sLPage.findMany({
    where: { businessId },
    orderBy: { updatedAt: 'desc' },
    include: {
      business: {
        select: { id: true, name: true, planTier: true },
      },
      modules: {
        orderBy: { order: 'asc' },
      },
      _count: {
        select: { cards: true, interactions: true },
      },
    },
  });
}

export async function upsertPageWithModules(params: {
  id?: string;
  businessId: string;
  data: SavePageInput;
}) {
  const { modules, ...pageData } = params.data;

  return prisma.$transaction(async (tx) => {
    let page;
    if (params.id) {
      page = await tx.sLPage.update({
        where: { id: params.id },
        data: {
          ...pageData,
          slug: pageData.slug.toLowerCase().trim(),
        },
      });
    } else {
      page = await tx.sLPage.create({
        data: {
          ...pageData,
          slug: pageData.slug.toLowerCase().trim(),
          businessId: params.businessId,
        },
      });
    }

    if (modules && modules.length > 0) {
      // Delete existing modules and recreate them with correct ordering
      await tx.sLPageModule.deleteMany({
        where: { pageId: page.id },
      });

      await tx.sLPageModule.createMany({
        data: modules.map((m: SaveModuleInput, index: number) => ({
          pageId: page.id,
          type: m.type,
          title: m.title,
          subtitle: m.subtitle,
          configJson: m.configJson,
          order: m.order ?? index,
          isVisible: m.isVisible ?? true,
        })),
      });
    }

    return tx.sLPage.findUnique({
      where: { id: page.id },
      include: {
        modules: {
          orderBy: { order: 'asc' },
        },
      },
    });
  });
}
