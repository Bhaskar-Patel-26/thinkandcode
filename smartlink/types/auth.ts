export type UserRole =
  | 'SUPER_ADMIN'
  | 'BUSINESS_OWNER';

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  isActive: boolean;
  businessId?: string;
  businessName?: string;
}

export interface SessionData {
  userId: string;
  email: string;
  name: string;
  role: UserRole;
  businessId?: string;
  businessRole?: UserRole;
  exp: number;
}
