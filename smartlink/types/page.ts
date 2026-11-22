export type ModuleType =
  | 'REVIEW'
  | 'MENU'
  | 'SOCIAL'
  | 'WHATSAPP'
  | 'CONTACT'
  | 'WEBSITE'
  | 'MAPS'
  | 'BOOKING'
  | 'OFFERS';

export interface SmartLinkPageModuleData {
  id: string;
  pageId: string;
  type: ModuleType;
  title: string;
  subtitle?: string | null;
  configJson: Record<string, any>;
  order: number;
  isVisible: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface SmartLinkPageData {
  id: string;
  businessId: string;
  slug: string;
  title: string;
  description?: string | null;
  logoUrl?: string | null;
  profileImageUrl?: string | null;
  coverImageUrl?: string | null;
  themeColor: string;
  backgroundColor: string;
  buttonStyle: string;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
  modules?: SmartLinkPageModuleData[];
}
