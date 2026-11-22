export type PhysicalStatus = 'BLANK' | 'PROGRAMMED' | 'VERIFIED' | 'DAMAGED';
export type AssignmentStatus = 'UNASSIGNED' | 'ASSIGNED' | 'SUSPENDED' | 'RETIRED';
export type RedirectMode = 'DIRECT' | 'LANDING_PAGE';

export interface SmartLinkCardData {
  id: string;
  internalCode: string;
  publicToken: string;
  physicalStatus: PhysicalStatus;
  assignmentStatus: AssignmentStatus;
  businessId?: string | null;
  businessName?: string | null;
  activeMode: RedirectMode;
  directUrl?: string | null;
  landingPageId?: string | null;
  notes?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CardRedirectTarget {
  cardId: string;
  businessId: string | null;
  mode: RedirectMode;
  destinationUrl: string;
  isLandingPage: boolean;
  landingPageSlug?: string | null;
}
