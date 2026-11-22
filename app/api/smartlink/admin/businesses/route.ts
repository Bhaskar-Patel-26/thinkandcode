import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/smartlink/services/auth.service';
import {
  listAllBusinesses,
  createBusiness,
  updateBusinessStatus,
} from '@/smartlink/repositories/business.repository';
import { createBusinessSchema } from '@/smartlink/validators/business.schema';

export async function GET(req: NextRequest) {
  const session = await getSession(req);
  if (!session || session.role !== 'SUPER_ADMIN') {
    return NextResponse.json({ success: false, error: 'Super Admin access required' }, { status: 403 });
  }

  const businesses = await listAllBusinesses();
  return NextResponse.json({ success: true, businesses });
}

export async function POST(req: NextRequest) {
  const session = await getSession(req);
  if (!session || session.role !== 'SUPER_ADMIN') {
    return NextResponse.json({ success: false, error: 'Super Admin access required' }, { status: 403 });
  }

  const body = await req.json();
  const parsed = createBusinessSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: parsed.error.issues[0]?.message || 'Invalid business data' },
      { status: 400 }
    );
  }

  try {
    const business = await createBusiness({
      name: parsed.data.name,
      slug: parsed.data.slug,
      logoUrl: parsed.data.logoUrl,
      ownerUserId: body.ownerUserId,
    });

    return NextResponse.json({
      success: true,
      business,
      message: 'Business created successfully',
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  const session = await getSession(req);
  if (!session || session.role !== 'SUPER_ADMIN') {
    return NextResponse.json({ success: false, error: 'Super Admin access required' }, { status: 403 });
  }

  const body = await req.json();
  const { businessId, status } = body;

  if (!businessId || !status) {
    return NextResponse.json({ success: false, error: 'businessId and status required' }, { status: 400 });
  }

  try {
    const business = await updateBusinessStatus(businessId, status);
    return NextResponse.json({
      success: true,
      business,
      message: `Business status updated to ${status}`,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
