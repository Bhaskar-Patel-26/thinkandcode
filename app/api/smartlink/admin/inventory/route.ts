import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/smartlink/services/auth.service';
import {
  registerPhysicalCard,
  getAllInventoryCards,
  verifyCardPhysical,
} from '@/smartlink/services/card.service';
import { registerCardSchema } from '@/smartlink/validators/card.schema';

export async function GET(req: NextRequest) {
  const session = await getSession(req);
  if (!session || session.role !== 'SUPER_ADMIN') {
    return NextResponse.json({ success: false, error: 'Super Admin access required' }, { status: 403 });
  }

  const cards = await getAllInventoryCards();
  return NextResponse.json({ success: true, cards });
}

export async function POST(req: NextRequest) {
  const session = await getSession(req);
  if (!session || session.role !== 'SUPER_ADMIN') {
    return NextResponse.json({ success: false, error: 'Super Admin access required' }, { status: 403 });
  }

  const body = await req.json();
  const parsed = registerCardSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: parsed.error.issues[0]?.message || 'Invalid card data' },
      { status: 400 }
    );
  }

  try {
    const card = await registerPhysicalCard({
      internalCode: parsed.data.internalCode,
      planTier: parsed.data.planTier,
      activationPin: parsed.data.activationPin,
      notes: parsed.data.notes,
      registeredByUserId: session.userId,
    });

    return NextResponse.json({
      success: true,
      card,
      message: `Card ${card.internalCode} registered successfully`,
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
  const { cardId, physicalStatus } = body;

  if (!cardId || !physicalStatus) {
    return NextResponse.json({ success: false, error: 'cardId and physicalStatus required' }, { status: 400 });
  }

  try {
    const card = await verifyCardPhysical(cardId, physicalStatus, session.userId);
    return NextResponse.json({
      success: true,
      card,
      message: `Card status updated to ${physicalStatus}`,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
