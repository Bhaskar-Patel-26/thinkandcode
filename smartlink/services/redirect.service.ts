import { findCardByPublicToken } from '../repositories/card.repository';
import { recordScanEvent } from '../repositories/analytics.repository';
import { isBotUserAgent } from '../utils/bot-detector';
import { parseUserAgent } from '../utils/device-detector';
import { hashIpForPrivacy } from '../utils/ip-hasher';
import { ScanSource } from '../types/analytics';

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://thinkandcode.in';

export interface ResolveRedirectParams {
  token: string;
  source: ScanSource;
  ipAddress?: string | null;
  userAgent?: string | null;
  referrer?: string | null;
  editMode?: boolean;
  baseUrl?: string;
}

export interface ResolveRedirectResult {
  status: 'FOUND' | 'NOT_FOUND' | 'UNASSIGNED' | 'SUSPENDED';
  destinationUrl: string;
  isLandingPage: boolean;
  internalCode?: string;
  cardId?: string;
  businessName?: string;
}

export async function resolveCardRedirect(
  params: ResolveRedirectParams
): Promise<ResolveRedirectResult> {
  const baseUrl = params.baseUrl || process.env.NEXT_PUBLIC_APP_URL || 'https://thinkandcode.in';
  const card = await findCardByPublicToken(params.token);

  if (!card) {
    return {
      status: 'NOT_FOUND',
      destinationUrl: `${baseUrl}/smartlink?error=invalid_card`,
      isLandingPage: false,
    };
  }

  // Parse visitor details
  const isBot = isBotUserAgent(params.userAgent);
  const { deviceCategory, browserCategory, osCategory } = parseUserAgent(params.userAgent);
  const ipHash = hashIpForPrivacy(params.ipAddress);

  // Asynchronously record scan event without waiting on it
  recordScanEvent({
    cardId: card.id,
    businessId: card.businessId,
    source: params.source,
    ipHash,
    userAgent: params.userAgent?.slice(0, 500),
    deviceCategory,
    browserCategory,
    osCategory,
    referrer: params.referrer?.slice(0, 500),
    isBot,
  }).catch((err) => {
    console.error('ScanEvent recording error:', err);
  });

  // If explicit edit mode requested (e.g. /q/TOKEN?edit=1)
  if (params.editMode) {
    return {
      status: 'FOUND',
      destinationUrl: `${baseUrl}/smartlink/activate/${card.publicToken}?edit=1`,
      isLandingPage: false,
      internalCode: card.internalCode,
      cardId: card.id,
    };
  }

  // Check card status: If card has no destination yet (unassigned or retail unconfigured)
  if (!card.directUrl && !card.landingPageId) {
    return {
      status: 'UNASSIGNED',
      destinationUrl: `${baseUrl}/smartlink/activate/${card.publicToken}`,
      isLandingPage: false,
      internalCode: card.internalCode,
      cardId: card.id,
    };
  }

  if (card.assignmentStatus === 'SUSPENDED' || card.assignmentStatus === 'RETIRED') {
    return {
      status: 'SUSPENDED',
      destinationUrl: `${baseUrl}/smartlink?status=suspended`,
      isLandingPage: false,
      internalCode: card.internalCode,
      cardId: card.id,
    };
  }

  // Resolve Mode
  if (card.activeMode === 'LANDING_PAGE' && card.landingPage?.slug) {
    return {
      status: 'FOUND',
      destinationUrl: `${baseUrl}/smartlink/p/${card.landingPage.slug}?src=${params.source.toLowerCase()}`,
      isLandingPage: true,
      internalCode: card.internalCode,
      cardId: card.id,
      businessName: card.business?.name,
    };
  }

  // Direct Mode (or fallback if landing page is not configured)
  const rawTargetUrl = card.directUrl || '';
  const targetUrl = rawTargetUrl
    ? rawTargetUrl.startsWith('/')
      ? `${baseUrl}${rawTargetUrl}`
      : rawTargetUrl
    : `${baseUrl}/smartlink?status=pending_setup&code=${card.internalCode}`;

  return {
    status: 'FOUND',
    destinationUrl: targetUrl,
    isLandingPage: false,
    internalCode: card.internalCode,
    cardId: card.id,
    businessName: card.business?.name,
  };
}
