import { NextRequest, NextResponse } from 'next/server';
import { getCardDetails } from '@/smartlink/services/card.service';
import {
  generateQrSvg,
  generatePrintableQrBuffer,
} from '@/smartlink/services/qr.service';

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const card = await getCardDetails(id);

  if (!card) {
    return NextResponse.json({ success: false, error: 'Card not found' }, { status: 404 });
  }

  const { searchParams } = new URL(req.url);
  const format = searchParams.get('format') || 'png';
  const download = searchParams.get('download') === 'true';

  const origin = process.env.NEXT_PUBLIC_APP_URL || req.nextUrl.origin;
  const qrUrl = `${origin}/q/${card.publicToken}`;

  if (format === 'svg') {
    const svgString = await generateQrSvg(qrUrl);
    const headers: Record<string, string> = {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=31536000, immutable',
    };
    if (download) {
      headers['Content-Disposition'] = `attachment; filename="${card.internalCode}-qrcode.svg"`;
    }
    return new NextResponse(svgString, { status: 200, headers });
  }

  if (format === 'print') {
    const buffer = await generatePrintableQrBuffer(qrUrl);
    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        'Content-Type': 'image/png',
        'Content-Disposition': `attachment; filename="${card.internalCode}-print-qrcode.png"`,
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  }

  // Default PNG buffer
  const buffer = await generatePrintableQrBuffer(qrUrl, { width: 512 });
  const headers: Record<string, string> = {
    'Content-Type': 'image/png',
    'Cache-Control': 'public, max-age=31536000, immutable',
  };
  if (download) {
    headers['Content-Disposition'] = `attachment; filename="${card.internalCode}-qrcode.png"`;
  }
  return new NextResponse(new Uint8Array(buffer), { status: 200, headers });
}
