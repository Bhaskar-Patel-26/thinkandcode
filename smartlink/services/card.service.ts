import {
  findCardById,
  findCardByPublicToken,
  findCardByInternalCode,
  createCard,
  updateCardDestination,
  updateCardPhysicalStatus,
  updateCardPlanTier,
  assignCardToBusiness,
  unassignCard as unassignCardRepo,
  listCardsByBusinessId,
  listAllCards,
} from '../repositories/card.repository';
import { createAuditLog } from '../repositories/audit.repository';
import { generatePublicToken, generateActivationPin } from '../utils/crypto';
import { isValidDestinationUrl } from '../utils/url-validator';
import { PhysicalStatus, RedirectMode } from '../types/card';

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://thinkandcode.in';

export function getPermanentUrls(publicToken: string) {
  return {
    qrUrl: `${BASE_URL}/q/${publicToken}`,
    nfcUrl: `${BASE_URL}/n/${publicToken}`,
  };
}

export async function registerPhysicalCard(params: {
  internalCode: string;
  notes?: string;
  planTier?: string;
  activationPin?: string;
  registeredByUserId: string;
}) {
  const existing = await findCardByInternalCode(params.internalCode);
  if (existing) {
    throw new Error(`Card with internal code "${params.internalCode}" already exists.`);
  }

  const publicToken = generatePublicToken(12);
  const activationPin = params.activationPin || generateActivationPin();
  const planTier = params.planTier || 'TIER_299';

  const card = await createCard({
    internalCode: params.internalCode,
    publicToken,
    activationPin,
    planTier,
    notes: params.notes,
  });

  await createAuditLog({
    userId: params.registeredByUserId,
    action: 'CARD_REGISTERED',
    entityType: 'SmartLinkCard',
    entityId: card.id,
    metadataJson: { internalCode: card.internalCode, publicToken, activationPin, planTier },
  });

  return {
    ...card,
    ...getPermanentUrls(card.publicToken),
  };
}

export async function setCardDestination(params: {
  cardId: string;
  businessId: string;
  userId: string;
  activeMode: RedirectMode;
  directUrl?: string | null;
  landingPageId?: string | null;
}) {
  const card = await findCardById(params.cardId);
  if (!card) {
    throw new Error('Card not found.');
  }

  // Ensure card belongs to this business
  if (card.businessId !== params.businessId) {
    throw new Error('Unauthorized access to card.');
  }

  if (params.activeMode === 'DIRECT') {
    if (!params.directUrl) {
      throw new Error('Direct URL is required when Direct mode is selected.');
    }
    const validation = isValidDestinationUrl(params.directUrl);
    if (!validation.valid) {
      throw new Error(validation.error || 'Invalid destination URL.');
    }
    params.directUrl = validation.normalizedUrl;
  }

  const updated = await updateCardDestination(params.cardId, {
    activeMode: params.activeMode,
    directUrl: params.directUrl,
    landingPageId: params.landingPageId,
  });

  await createAuditLog({
    userId: params.userId,
    businessId: params.businessId,
    action: 'DESTINATION_UPDATED',
    entityType: 'SmartLinkCard',
    entityId: card.id,
    metadataJson: {
      activeMode: params.activeMode,
      directUrl: params.directUrl,
      landingPageId: params.landingPageId,
    },
  });

  return updated;
}

export async function verifyCardPhysical(cardId: string, status: PhysicalStatus, userId: string) {
  const card = await updateCardPhysicalStatus(cardId, status);
  await createAuditLog({
    userId,
    action: 'CARD_PHYSICAL_STATUS_CHANGED',
    entityType: 'SmartLinkCard',
    entityId: cardId,
    metadataJson: { status },
  });
  return card;
}

export async function changeCardPlanTier(cardId: string, planTier: string, userId: string) {
  const card = await updateCardPlanTier(cardId, planTier);
  await createAuditLog({
    userId,
    action: 'CARD_PLAN_TIER_CHANGED',
    entityType: 'SmartLinkCard',
    entityId: cardId,
    metadataJson: { planTier },
  });
  return card;
}

export async function assignCard(params: {
  cardId: string;
  businessId: string;
  assignedByUserId: string;
  notes?: string;
}) {
  const result = await assignCardToBusiness(params);
  await createAuditLog({
    userId: params.assignedByUserId,
    businessId: params.businessId,
    action: 'CARD_ASSIGNED',
    entityType: 'SmartLinkCard',
    entityId: params.cardId,
    metadataJson: { businessId: params.businessId },
  });
  return result;
}

export async function unassignCard(params: { cardId: string; notes?: string }) {
  return unassignCardRepo(params);
}

export async function getCardDetails(cardId: string) {
  const card = await findCardById(cardId);
  if (!card) return null;
  return {
    ...card,
    ...getPermanentUrls(card.publicToken),
  };
}

export async function getBusinessCards(businessId: string) {
  const cards = await listCardsByBusinessId(businessId);
  return cards.map((c) => ({
    ...c,
    ...getPermanentUrls(c.publicToken),
  }));
}

export async function getAllInventoryCards() {
  const cards = await listAllCards();
  return cards.map((c) => ({
    ...c,
    ...getPermanentUrls(c.publicToken),
  }));
}
