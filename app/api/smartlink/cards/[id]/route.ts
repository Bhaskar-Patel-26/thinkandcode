import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/smartlink/services/auth.service';
import { getCardDetails, setCardDestination } from '@/smartlink/services/card.service';
import { updateDestinationSchema } from '@/smartlink/validators/card.schema';

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getSession(req);
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await context.params;
  const card = await getCardDetails(id);
  if (!card) {
    return NextResponse.json({ success: false, error: 'Card not found' }, { status: 404 });
  }

  // Tenant check
  if (session.role !== 'SUPER_ADMIN' && card.businessId !== session.businessId) {
    return NextResponse.json({ success: false, error: 'Access forbidden' }, { status: 403 });
  }

  return NextResponse.json({ success: true, card });
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getSession(req);
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await context.params;
  const body = await req.json();

  const parsed = updateDestinationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: parsed.error.issues[0]?.message || 'Invalid input' },
      { status: 400 }
    );
  }

  const card = await getCardDetails(id);
  if (!card) {
    return NextResponse.json({ success: false, error: 'Card not found' }, { status: 404 });
  }

  const targetBusinessId = card.businessId || session.businessId;
  if (!targetBusinessId) {
    return NextResponse.json({ success: false, error: 'Card has no business assigned' }, { status: 400 });
  }

  // Tenant check
  if (session.role !== 'SUPER_ADMIN' && card.businessId !== session.businessId) {
    return NextResponse.json({ success: false, error: 'Access forbidden' }, { status: 403 });
  }

  try {
    const updated = await setCardDestination({
      cardId: id,
      businessId: targetBusinessId,
      userId: session.userId,
      activeMode: parsed.data.activeMode,
      directUrl: parsed.data.directUrl,
      landingPageId: parsed.data.landingPageId,
    });

    return NextResponse.json({
      success: true,
      card: updated,
      message: 'Card destination updated successfully',
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
