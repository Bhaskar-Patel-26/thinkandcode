import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { verifyPassword, signTeacherToken, TEACHER_COOKIE_NAME } from '@/lib/quiz-auth';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: 'Email and password are required.' },
        { status: 400 }
      );
    }

    const cleanEmail = email.trim().toLowerCase();

    // 1. Check if teacher exists in database
    const teacher = await prisma.quizTeacher.findUnique({
      where: { email: cleanEmail },
    });

    if (teacher) {
      const isValid = verifyPassword(password, teacher.passwordHash);
      if (!isValid) {
        return NextResponse.json(
          { success: false, error: 'Invalid email or password.' },
          { status: 401 }
        );
      }

      const token = signTeacherToken({
        teacherId: teacher.id,
        email: teacher.email,
        name: teacher.name,
      });

      const response = NextResponse.json({
        success: true,
        message: 'Teacher login successful',
        user: {
          id: teacher.id,
          name: teacher.name,
          email: teacher.email,
          role: 'TEACHER',
        },
        token,
      });

      response.cookies.set({
        name: TEACHER_COOKIE_NAME,
        value: token,
        httpOnly: false,
        path: '/',
        maxAge: 60 * 60 * 24 * 7, // 7 days
        sameSite: 'lax',
      });

      return response;
    }

    // 2. Fallback check for demo / admin credentials
    const validEmail = (process.env.ADMIN_Email || 'admin@gmail.com').trim().toLowerCase();
    const validPassword = (process.env.ADMIN_PASSWORD || 'admin@123').trim();

    if (cleanEmail === validEmail && password.trim() === validPassword) {
      const token = signTeacherToken({
        teacherId: 'admin',
        email: validEmail,
        name: 'Teacher Admin',
      });

      const response = NextResponse.json({
        success: true,
        message: 'Teacher login successful',
        user: {
          id: 'admin',
          name: 'Teacher Admin',
          email: validEmail,
          role: 'TEACHER',
        },
        token,
      });

      response.cookies.set({
        name: TEACHER_COOKIE_NAME,
        value: token,
        httpOnly: false,
        path: '/',
        maxAge: 60 * 60 * 24 * 7,
        sameSite: 'lax',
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
