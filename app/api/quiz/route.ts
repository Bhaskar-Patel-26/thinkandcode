import { NextRequest, NextResponse } from 'next/server';
import { getAllQuizzes, createQuiz } from '@/lib/quiz';
import { getTeacherSession } from '@/lib/quiz-auth';

export async function GET(req: NextRequest) {
  try {
    const session = await getTeacherSession(req);
    const quizzes = await getAllQuizzes(session?.teacherId);
    return NextResponse.json({ success: true, data: quizzes });
  } catch (error: any) {
    console.error('Error fetching quizzes:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch quizzes.' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (!body.title || !Array.isArray(body.questions) || body.questions.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Quiz title and at least 1 question are required.' },
        { status: 400 }
      );
    }

    const session = await getTeacherSession(req);
    const quiz = await createQuiz(body, session?.teacherId);
    return NextResponse.json({ success: true, data: quiz });
  } catch (error: any) {
    console.error('SERVER ERROR in POST /api/quiz:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || 'Failed to create quiz.',
        details: error.stack || String(error)
      },
      { status: 500 }
    );
  }
}
