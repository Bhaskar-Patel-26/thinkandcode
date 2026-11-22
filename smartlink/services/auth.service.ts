import { cookies } from 'next/headers';
import { NextRequest } from 'next/server';
import { findUserByEmail, findUserById } from '../repositories/user.repository';
import { getBusinessMembership } from '../repositories/business.repository';
import { verifyPassword } from '../utils/crypto';
import { signJwt, verifyJwt } from '../utils/jwt';
import { SessionData, UserRole } from '../types/auth';
import { hasMinimumRole } from '../constants/roles';

export const AUTH_COOKIE_NAME = 'smartlink_session';

export async function authenticateUser(email: string, passwordPlain: string) {
  const user = await findUserByEmail(email);
  if (!user || !user.isActive) {
    return { success: false, error: 'Invalid email or password.' };
  }

  const isValid = verifyPassword(passwordPlain, user.passwordHash);
  if (!isValid) {
    return { success: false, error: 'Invalid email or password.' };
  }

  // Determine primary business membership if any
  const primaryMembership = user.memberships[0];

  const sessionPayload: Omit<SessionData, 'exp'> = {
    userId: user.id,
    email: user.email,
    name: user.name,
    role: user.role as UserRole,
    businessId: primaryMembership?.businessId,
    businessRole: primaryMembership?.role as UserRole,
  };

  const token = signJwt(sessionPayload);

  return {
    success: true,
    token,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      businessId: primaryMembership?.businessId,
      businessName: primaryMembership?.business?.name,
    },
  };
}

/**
 * Extracts and verifies the session token from cookies or Authorization header.
 */
export async function getSession(req?: NextRequest): Promise<SessionData | null> {
  let token: string | undefined;

  if (req) {
    const authHeader = req.headers.get('authorization');
    if (authHeader?.startsWith('Bearer ')) {
      token = authHeader.substring(7);
    } else {
      token = req.cookies.get(AUTH_COOKIE_NAME)?.value;
    }
  } else {
    try {
      const cookieStore = await cookies();
      token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
    } catch {
      // In non-server context
    }
  }

  if (!token) return null;
  return verifyJwt(token);
}

/**
 * Server-side tenant isolation check:
 * Returns true if the user is SUPER_ADMIN or is an authorized member of the requested business.
 */
export async function verifyBusinessAccess(
  session: SessionData,
  businessId: string,
  minRole: UserRole = 'BUSINESS_OWNER'
): Promise<boolean> {
  if (session.role === 'SUPER_ADMIN') {
    return true;
  }

  const membership = await getBusinessMembership(session.userId, businessId);
  if (!membership) {
    return false;
  }

  return hasMinimumRole(membership.role as UserRole, minRole);
}
