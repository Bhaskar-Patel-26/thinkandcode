import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/smartlink/services/auth.service';
import { findPageById } from '@/smartlink/repositories/page.repository';

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getSession(req);
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await context.params;
  const page = await findPageById(id);

  if (!page) {
    return NextResponse.json({ success: false, error: 'Page not found' }, { status: 404 });
  }

  if (session.role !== 'SUPER_ADMIN' && page.businessId !== session.businessId) {
    return NextResponse.json({ success: false, error: 'Access forbidden' }, { status: 403 });
  }

  return NextResponse.json({ success: true, page });
}
