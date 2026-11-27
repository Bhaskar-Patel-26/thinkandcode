import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { hashPassword, signTeacherToken, TEACHER_COOKIE_NAME } from '@/lib/quiz-auth';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, password } = body;

    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return NextResponse.json(
        { success: false, error: 'Please enter your full name (at least 2 characters).' },
        { status: 400 }
      );
    }

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    if (!password || typeof password !== 'string' || password.length < 6) {
      return NextResponse.json(
        { success: false, error: 'Password must be at least 6 characters long.' },
        { status: 400 }
      );
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim();

    // Check if an account already exists with this email
    const existing = await prisma.quizTeacher.findUnique({
      where: { email: cleanEmail },
    });

    if (existing) {
      return NextResponse.json(
        { success: false, error: 'A teacher account with this email already exists. Please log in.' },
        { status: 400 }
      );
    }

    const passwordHash = hashPassword(password);

    const teacher = await prisma.quizTeacher.create({
      data: {
        name: cleanName,
        email: cleanEmail,
        passwordHash,
      },
    });

    const token = signTeacherToken({
      teacherId: teacher.id,
      email: teacher.email,
      name: teacher.name,
    });

    const response = NextResponse.json({
      success: true,
      message: 'Teacher account registered successfully!',
      teacher: {
        id: teacher.id,
        name: teacher.name,
        email: teacher.email,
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
  } catch (error: any) {
    console.error('Error during teacher registration:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create teacher account. Please try again.' },
      { status: 500 }
    );
  }
}
