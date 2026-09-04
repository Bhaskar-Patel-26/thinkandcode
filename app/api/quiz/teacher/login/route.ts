import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password } = body;

    const validEmail = process.env.ADMIN_Email || 'admin@gmail.com';
    const validPassword = process.env.ADMIN_PASSWORD || 'admin@123';

    if (
      email &&
      password &&
      email.trim().toLowerCase() === validEmail.trim().toLowerCase() &&
      password.trim() === validPassword.trim()
    ) {
      const response = NextResponse.json({
        success: true,
        message: 'Teacher login successful',
        user: { email: validEmail, role: 'TEACHER' }
      });

      // Set cookie for session persistence
      response.cookies.set({
        name: 'teacher_session',
        value: 'authenticated',
        httpOnly: false,
        path: '/',
        maxAge: 60 * 60 * 24 * 7 // 7 days
      });

      return response;
    }

    return NextResponse.json(
      { success: false, error: 'Invalid teacher email or password.' },
      { status: 401 }
    );
  } catch (error: any) {
    console.error('Error during teacher login:', error);
    return NextResponse.json(
      { success: false, error: 'Server authentication error.' },
      { status: 500 }
    );
  }
}
