import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import { NextRequest } from 'next/server';
import { hashPassword, verifyPassword } from '@/smartlink/utils/crypto';

export { hashPassword, verifyPassword };

export const TEACHER_COOKIE_NAME = 'teacher_session';
const JWT_SECRET = process.env.JWT_SECRET || 'secret@2025';

export interface TeacherSessionData {
  teacherId: string;
  email: string;
  name: string;
  exp?: number;
}

function base64UrlEncode(str: string): string {
  return Buffer.from(str)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

function base64UrlDecode(str: string): string {
  let base64 = str.replace(/-/g, '+').replace(/_/g, '/');
  while (base64.length % 4) {
    base64 += '=';
  }
  return Buffer.from(base64, 'base64').toString('utf-8');
}

export function signTeacherToken(
  payload: Omit<TeacherSessionData, 'exp'>,
  expiresInSeconds = 60 * 60 * 24 * 7 // 7 days
): string {
  const header = { alg: 'HS256', typ: 'JWT' };
  const exp = Math.floor(Date.now() / 1000) + expiresInSeconds;
  const fullPayload: TeacherSessionData = { ...payload, exp };

  const encodedHeader = base64UrlEncode(JSON.stringify(header));
  const encodedPayload = base64UrlEncode(JSON.stringify(fullPayload));

  const signature = crypto
    .createHmac('sha256', JWT_SECRET)
    .update(`${encodedHeader}.${encodedPayload}`)
    .digest('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');

  return `${encodedHeader}.${encodedPayload}.${signature}`;
}

export function verifyTeacherToken(token: string): TeacherSessionData | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const [encodedHeader, encodedPayload, signature] = parts;

    const expectedSignature = crypto
      .createHmac('sha256', JWT_SECRET)
      .update(`${encodedHeader}.${encodedPayload}`)
      .digest('base64')
      .replace(/=/g, '')
      .replace(/\+/g, '-')
      .replace(/\//g, '_');

    const expectedBuf = Buffer.from(expectedSignature);
    const actualBuf = Buffer.from(signature);
    if (expectedBuf.length !== actualBuf.length || !crypto.timingSafeEqual(expectedBuf, actualBuf)) {
      return null;
    }

    const payload: TeacherSessionData = JSON.parse(base64UrlDecode(encodedPayload));
    const now = Math.floor(Date.now() / 1000);
    if (payload.exp && payload.exp < now) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

export async function getTeacherSession(req?: NextRequest | Request): Promise<TeacherSessionData | null> {
  let token: string | undefined;

  // 1. Check Authorization: Bearer <token> header
  if (req && 'headers' in req) {
    const authHeader = req.headers.get('authorization');
    if (authHeader && authHeader.toLowerCase().startsWith('bearer ')) {
      token = authHeader.substring(7).trim();
    }
  }

  // 2. Check NextRequest cookies
  if (!token && req && 'cookies' in req && typeof (req as NextRequest).cookies?.get === 'function') {
    token = (req as NextRequest).cookies.get(TEACHER_COOKIE_NAME)?.value;
  } else if (!token && req && 'headers' in req) {
    const cookieHeader = req.headers.get('cookie') || '';
    const match = cookieHeader.match(new RegExp(`(?:^|; )${TEACHER_COOKIE_NAME}=([^;]*)`));
    if (match) {
      token = decodeURIComponent(match[1]);
    }
  }

  if (!token) {
    try {
      const cookieStore = await cookies();
      token = cookieStore.get(TEACHER_COOKIE_NAME)?.value;
    } catch {
      // Non-server context
    }
  }

  if (!token) return null;

  // Support legacy session value if token was 'authenticated'
  if (token === 'authenticated') {
    return {
      teacherId: 'admin',
      email: process.env.ADMIN_Email || 'admin@gmail.com',
      name: 'Teacher Admin',
    };
  }

  return verifyTeacherToken(token);
}
