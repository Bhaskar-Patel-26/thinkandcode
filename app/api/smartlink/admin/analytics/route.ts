import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/smartlink/services/auth.service';
import { getGlobalPlatformAnalytics } from '@/smartlink/repositories/analytics.repository';

export async function GET(req: NextRequest) {
  const session = await getSession(req);
  if (!session || session.role !== 'SUPER_ADMIN') {
    return NextResponse.json({ success: false, error: 'Super Admin access required' }, { status: 403 });
  }

  const analytics = await getGlobalPlatformAnalytics();
  return NextResponse.json({ success: true, analytics });
}
