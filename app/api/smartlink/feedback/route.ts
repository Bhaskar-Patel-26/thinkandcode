import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getSession } from '@/smartlink/services/auth.service';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { businessId, pageId, rating, feedback, customerName, customerPhone, customerEmail } = body;

    if (!businessId) {
      return NextResponse.json({ success: false, error: 'Business ID is required' }, { status: 400 });
    }

    const numRating = Number(rating);
    if (!numRating || numRating < 1 || numRating > 3) {
      return NextResponse.json({ success: false, error: 'Rating must be 1, 2, or 3 stars' }, { status: 400 });
    }

    if (!feedback || typeof feedback !== 'string' || feedback.trim().length < 3) {
      return NextResponse.json({ success: false, error: 'Please enter your feedback comments' }, { status: 400 });
    }

    const saved = await prisma.sLFeedback.create({
      data: {
        businessId,
        pageId: pageId || null,
        rating: numRating,
        feedback: feedback.trim(),
        customerName: customerName ? customerName.trim() : null,
        customerPhone: customerPhone ? customerPhone.trim() : null,
        customerEmail: customerEmail ? customerEmail.trim() : null,
        status: 'PENDING',
      },
    });

    return NextResponse.json({
      success: true,
      id: saved.id,
      message: 'Private feedback received by management. Thank you!',
    });
  } catch (error: any) {
    console.error('Feedback submission error:', error);
    return NextResponse.json({ success: false, error: 'Failed to record feedback' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const session = await getSession(req);
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const targetBusinessId = searchParams.get('businessId') || session.businessId;

    if (!targetBusinessId) {
      return NextResponse.json({ success: false, error: 'Business ID required' }, { status: 400 });
    }

    if (session.role !== 'SUPER_ADMIN' && session.businessId !== targetBusinessId) {
      return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });
    }

    const feedbacks = await prisma.sLFeedback.findMany({
      where: { businessId: targetBusinessId },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });

    return NextResponse.json({ success: true, feedbacks });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const session = await getSession(req);
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { feedbackId, status } = body;

    if (!feedbackId || !status) {
      return NextResponse.json({ success: false, error: 'Missing feedbackId or status' }, { status: 400 });
    }

    const updated = await prisma.sLFeedback.update({
      where: { id: feedbackId },
      data: { status },
    });

    return NextResponse.json({ success: true, feedback: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
