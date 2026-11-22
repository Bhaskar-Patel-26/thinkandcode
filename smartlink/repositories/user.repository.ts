import prisma from '../../lib/prisma';
import { UserRole } from '../types/auth';

export async function findUserByEmail(email: string) {
  return prisma.sLUser.findUnique({
    where: { email: email.toLowerCase().trim() },
    include: {
      memberships: {
        include: {
          business: true,
        },
      },
    },
  });
}

export async function findUserById(id: string) {
  return prisma.sLUser.findUnique({
    where: { id },
    include: {
      memberships: {
        include: {
          business: true,
        },
      },
    },
  });
}

export async function createUser(data: {
  email: string;
  passwordHash: string;
  name: string;
  role: UserRole;
}) {
  return prisma.sLUser.create({
    data: {
      email: data.email.toLowerCase().trim(),
      passwordHash: data.passwordHash,
      name: data.name.trim(),
      role: data.role,
    },
  });
}
