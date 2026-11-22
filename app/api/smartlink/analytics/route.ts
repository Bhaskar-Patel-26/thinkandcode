import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/smartlink/services/auth.service';
import { getBusinessAnalytics } from '@/smartlink/repositories/analytics.repository';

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

  if (session.role !== 'SUPER_ADMIN' && session.businessId !== targetBusinessId) {
    return NextResponse.json({ success: false, error: 'Access forbidden' }, { status: 403 });
  }

  const days = parseInt(searchParams.get('days') || '30', 10);
  const analytics = await getBusinessAnalytics(targetBusinessId, days);

  return NextResponse.json({ success: true, analytics });
}
