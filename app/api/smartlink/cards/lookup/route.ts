import { NextRequest, NextResponse } from 'next/server';
import { findCardByInternalCode } from '@/smartlink/repositories/card.repository';
import { verifyPassword } from '@/smartlink/utils/crypto';

export async function POST(req: NextRequest) {
  try {
    const { cardCode, pin } = await req.json();

    if (!cardCode || typeof cardCode !== 'string' || !cardCode.trim()) {
      return NextResponse.json(
        { success: false, error: 'Please enter your Card Code (e.g. TC001).' },
        { status: 400 }
      );
    }

    if (!pin || typeof pin !== 'string' || !pin.trim()) {
      return NextResponse.json(
        { success: false, error: 'Please enter the QR Edit PIN from your card packaging.' },
        { status: 400 }
      );
    }

    const card = await findCardByInternalCode(cardCode.trim().toUpperCase());
    if (!card) {
      return NextResponse.json(
        { success: false, error: `No SmartLink card found with code "${cardCode.trim().toUpperCase()}".` },
        { status: 404 }
      );
    }

    let isValid = false;
    if (card.editPasswordHash) {
      isValid = verifyPassword(pin.trim(), card.editPasswordHash);
    }
    if (!isValid && card.activationPin) {
      isValid = pin.trim() === card.activationPin.trim();
    }
    if (!card.editPasswordHash && !card.activationPin) {
      isValid = true;
    }

    if (!isValid) {
      return NextResponse.json(
        { success: false, error: 'Incorrect QR Edit PIN. Please check the code printed on your packaging.' },
        { status: 401 }
      );
    }

    return NextResponse.json({
      success: true,
      publicToken: card.publicToken,
      activateUrl: `/smartlink/activate/${card.publicToken}`,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Lookup failed' },
      { status: 500 }
    );
  }
}
