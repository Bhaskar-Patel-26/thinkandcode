import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/smartlink/services/auth.service';
import { assignCard, unassignCard } from '@/smartlink/services/card.service';
import { assignCardSchema } from '@/smartlink/validators/card.schema';

export async function POST(req: NextRequest) {
  const session = await getSession(req);
  if (!session || session.role !== 'SUPER_ADMIN') {
    return NextResponse.json({ success: false, error: 'Super Admin access required' }, { status: 403 });
  }

  const body = await req.json();
  const parsed = assignCardSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: parsed.error.issues[0]?.message || 'Invalid assignment data' },
      { status: 400 }
    );
  }

  try {
    const result = await assignCard({
      cardId: parsed.data.cardId,
      businessId: parsed.data.businessId,
      assignedByUserId: session.userId,
      notes: parsed.data.notes,
    });

    return NextResponse.json({
      success: true,
      card: result.card,
      assignment: result.assignment,
      message: 'Card assigned to business successfully',
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getSession(req);
  if (!session || session.role !== 'SUPER_ADMIN') {
    return NextResponse.json({ success: false, error: 'Super Admin access required' }, { status: 403 });
  }

  const { searchParams } = new URL(req.url);
  const cardId = searchParams.get('cardId');
  if (!cardId) {
    return NextResponse.json({ success: false, error: 'cardId is required' }, { status: 400 });
  }

  try {
    const card = await unassignCard({ cardId });
    return NextResponse.json({
      success: true,
      card,
      message: 'Card unassigned successfully',
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
