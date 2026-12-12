import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getSession } from '@/smartlink/services/auth.service';
import {
  listPagesByBusiness,
  upsertPageWithModules,
} from '@/smartlink/repositories/page.repository';
import { savePageSchema } from '@/smartlink/validators/page.schema';

export async function GET(req: NextRequest) {
  const session = await getSession(req);
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const targetBusinessId = searchParams.get('businessId') || session.businessId;

  if (!targetBusinessId) {
    return NextResponse.json({ success: false, error: 'No business assigned' }, { status: 400 });
  }

  // Tenant check
  if (session.role !== 'SUPER_ADMIN' && session.businessId !== targetBusinessId) {
    return NextResponse.json({ success: false, error: 'Access forbidden' }, { status: 403 });
  }

  const pages = await listPagesByBusiness(targetBusinessId);
  return NextResponse.json({ success: true, pages });
}

export async function POST(req: NextRequest) {
  const session = await getSession(req);
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const parsed = savePageSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: parsed.error.issues[0]?.message || 'Invalid page data' },
      { status: 400 }
    );
  }

  const targetBusinessId = body.businessId || session.businessId;
  if (!targetBusinessId) {
    return NextResponse.json({ success: false, error: 'No business assigned' }, { status: 400 });
  }

  if (session.role !== 'SUPER_ADMIN' && session.businessId !== targetBusinessId) {
    return NextResponse.json({ success: false, error: 'Access forbidden' }, { status: 403 });
  }

  try {
    const [existingPagesCount, linkedCardsBeforeCount] = await Promise.all([
      prisma.sLPage.count({
        where: { businessId: targetBusinessId },
      }),
      prisma.sLCard.count({
        where: {
          businessId: targetBusinessId,
          activeMode: 'LANDING_PAGE',
          landingPageId: { not: null },
        },
      }),
    ]);

    const page = await upsertPageWithModules({
      id: body.id,
      businessId: targetBusinessId,
      data: parsed.data,
    });

    let linkedCardsCount = 0;
    if (page && (!body.id || existingPagesCount === 0 || linkedCardsBeforeCount === 0)) {
      // Automatically route unlinked Pro/Growth cards of this business to the published Landing Page
      const result = await prisma.sLCard.updateMany({
        where: {
          businessId: targetBusinessId,
          landingPageId: null,
          planTier: { in: ['TIER_499', 'TIER_999'] },
        },
        data: {
          activeMode: 'LANDING_PAGE',
          landingPageId: page.id,
        },
      });
      linkedCardsCount = result.count;
    }

    return NextResponse.json({
      success: true,
      page,
      linkedCardsCount,
      message:
        linkedCardsCount > 0
          ? `Landing page published & activated on ${linkedCardsCount} card(s)!`
          : 'Landing page saved successfully',
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
