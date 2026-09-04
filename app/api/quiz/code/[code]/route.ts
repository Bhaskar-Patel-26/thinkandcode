import { NextResponse } from 'next/server';
import { getQuizByCode } from '@/lib/quiz';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ code: string }> }
) {
  try {
    const { code } = await params;
    const quiz = await getQuizByCode(code);

    if (!quiz) {
      return NextResponse.json(
        { success: false, error: 'Quiz not found or not published. Please check the access code.' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: quiz });
  } catch (error: any) {
    console.error('Error fetching quiz by code:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch quiz.' },
      { status: 500 }
    );
  }
}
