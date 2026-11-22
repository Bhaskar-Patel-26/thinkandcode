import { NextRequest, NextResponse } from 'next/server';
import { resolveCardRedirect } from '../../../smartlink/services/redirect.service';

export const dynamic = 'force-dynamic';

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ token: string }> }
) {
  const { token } = await context.params;

  const url = new URL(req.url);
  const editMode = url.searchParams.has('edit') || url.searchParams.has('activate');
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || req.nextUrl.origin;

  const ipAddress =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    '127.0.0.1';
  const userAgent = req.headers.get('user-agent');
  const referrer = req.headers.get('referer');

  const result = await resolveCardRedirect({
    token,
    source: 'NFC',
    ipAddress,
    userAgent,
    referrer,
    editMode,
    baseUrl,
  });

  return NextResponse.redirect(result.destinationUrl, {
    status: 307,
    headers: {
      'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
      Pragma: 'no-cache',
      Expires: '0',
    },
  });
}
