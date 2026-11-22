import { UserRole } from './auth';

export type BusinessStatus = 'ACTIVE' | 'SUSPENDED' | 'DEACTIVATED';

export interface BusinessData {
  id: string;
  name: string;
  slug: string;
  logoUrl?: string | null;
  status: BusinessStatus;
  createdAt: Date;
  updatedAt: Date;
  _count?: {
    cards: number;
    pages: number;
    memberships: number;
  };
}

export interface BusinessMembershipData {
  id: string;
  userId: string;
  businessId: string;
  role: UserRole;
  createdAt: Date;
  business?: BusinessData;
}
