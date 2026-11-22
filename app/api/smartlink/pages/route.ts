import { NextRequest, NextResponse } from 'next/server';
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
    const page = await upsertPageWithModules({
      id: body.id,
      businessId: targetBusinessId,
      data: parsed.data,
    });

    return NextResponse.json({
      success: true,
      page,
      message: 'Landing page saved successfully',
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
