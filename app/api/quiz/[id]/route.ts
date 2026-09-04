import { NextResponse } from 'next/server';
import { getQuizById, updateQuiz, toggleQuizPublish, deleteQuiz } from '@/lib/quiz';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const quiz = await getQuizById(id);

    if (!quiz) {
      return NextResponse.json(
        { success: false, error: 'Quiz not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: quiz });
  } catch (error: any) {
    console.error('Error fetching quiz details:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch quiz details' },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();

    if (!body.title || !Array.isArray(body.questions) || body.questions.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Quiz title and at least 1 question are required.' },
        { status: 400 }
      );
    }

    const updated = await updateQuiz(id, body);
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    console.error('Error updating quiz:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to update quiz.' },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();

    if (typeof body.isPublished !== 'boolean') {
      return NextResponse.json(
        { success: false, error: 'isPublished boolean is required' },
        { status: 400 }
      );
    }

    const updated = await toggleQuizPublish(id, body.isPublished);
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    console.error('Error updating quiz status:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to update quiz status' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await deleteQuiz(id);
    return NextResponse.json({ success: true, message: 'Quiz deleted successfully' });
  } catch (error: any) {
    console.error('Error deleting quiz:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to delete quiz' },
      { status: 500 }
    );
  }
}
