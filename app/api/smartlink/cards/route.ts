import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/smartlink/services/auth.service';
import { getBusinessCards } from '@/smartlink/services/card.service';

export async function GET(req: NextRequest) {
  const session = await getSession(req);
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const requestedBusinessId = searchParams.get('businessId') || session.businessId;

  if (!requestedBusinessId) {
    return NextResponse.json({ success: false, error: 'No business assigned' }, { status: 400 });
  }

  // Enforce tenant isolation: non-super-admins can only view their own business
  if (session.role !== 'SUPER_ADMIN' && session.businessId !== requestedBusinessId) {
    return NextResponse.json({ success: false, error: 'Access forbidden' }, { status: 403 });
  }

  const cards = await getBusinessCards(requestedBusinessId);
  return NextResponse.json({ success: true, cards });
}
