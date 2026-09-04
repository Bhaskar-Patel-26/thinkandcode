import { NextResponse } from 'next/server';
import { submitQuizAnswers } from '@/lib/quiz';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { quizId, studentName, answers } = body;

    if (!quizId || !studentName || !Array.isArray(answers)) {
      return NextResponse.json(
        { success: false, error: 'Quiz ID, student name, and answers array are required.' },
        { status: 400 }
      );
    }

    const submission = await submitQuizAnswers(body);
    return NextResponse.json({ success: true, data: submission });
  } catch (error: any) {
    console.error('Error processing quiz submission:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to submit quiz.' },
      { status: 500 }
    );
  }
}
