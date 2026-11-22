import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/smartlink/services/auth.service';
import { findUserById } from '@/smartlink/repositories/user.repository';

export async function GET(req: NextRequest) {
  const session = await getSession(req);
  if (!session) {
    return NextResponse.json({ success: false, user: null }, { status: 401 });
  }

  const user = await findUserById(session.userId);
  if (!user || !user.isActive) {
    return NextResponse.json({ success: false, user: null }, { status: 401 });
  }

  const primaryMembership = user.memberships[0];

  return NextResponse.json({
    success: true,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      businessId: primaryMembership?.businessId || session.businessId,
      businessName: primaryMembership?.business?.name,
      businessSlug: primaryMembership?.business?.slug,
      planTier: primaryMembership?.business?.planTier || 'TIER_499',
      memberships: user.memberships.map((m: any) => ({
        businessId: m.businessId,
        businessName: m.business?.name,
        businessSlug: m.business?.slug,
        role: m.role,
      })),
    },
  });
}
