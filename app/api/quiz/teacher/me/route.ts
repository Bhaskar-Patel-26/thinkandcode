import { NextRequest, NextResponse } from 'next/server';
import { getTeacherSession } from '@/lib/quiz-auth';

export async function GET(req: NextRequest) {
  try {
    const session = await getTeacherSession(req);
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    return NextResponse.json({
      success: true,
      teacher: {
        id: session.teacherId,
        name: session.name,
        email: session.email,
      },
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
