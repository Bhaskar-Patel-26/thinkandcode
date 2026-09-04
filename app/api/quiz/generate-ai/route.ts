import { NextResponse } from 'next/server';
import { generateAIQuiz } from '@/lib/ai';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { topic } = body;

    if (!topic || typeof topic !== 'string') {
      return NextResponse.json(
        { success: false, error: 'Topic is required to generate quiz.' },
        { status: 400 }
      );
    }

    const quizData = await generateAIQuiz(body);
    return NextResponse.json({ success: true, data: quizData });
  } catch (error: any) {
    console.error('Error generating AI quiz:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to generate AI quiz.' },
      { status: 500 }
    );
  }
}
