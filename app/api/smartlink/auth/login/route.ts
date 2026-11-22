import { NextRequest, NextResponse } from 'next/server';
import { authenticateUser, AUTH_COOKIE_NAME } from '@/smartlink/services/auth.service';
import { loginSchema } from '@/smartlink/validators/auth.schema';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || 'Invalid credentials' },
        { status: 400 }
      );
    }

    const result = await authenticateUser(parsed.data.email, parsed.data.password);
    if (!result.success || !result.token) {
      return NextResponse.json({ success: false, error: result.error }, { status: 401 });
    }

    const response = NextResponse.json({
      success: true,
      user: result.user,
      message: 'Login successful',
    });

    // Set secure HTTP-only cookie
    response.cookies.set({
      name: AUTH_COOKIE_NAME,
      value: result.token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error: any) {
    console.error('SmartLink login error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server authentication error' },
      { status: 500 }
    );
  }
}
