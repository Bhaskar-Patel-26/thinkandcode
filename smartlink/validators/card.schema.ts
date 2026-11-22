import { z } from 'zod';

export const registerCardSchema = z.object({
  internalCode: z
    .string()
    .min(3, 'Internal code must be at least 3 characters')
    .max(30)
    .regex(/^[A-Za-z0-9_-]+$/, 'Code can only contain letters, numbers, hyphens, and underscores')
    .toUpperCase(),
  planTier: z.enum(['TIER_299', 'TIER_199', 'TIER_499', 'TIER_999']).optional(),
  activationPin: z.string().min(4).max(12).optional(),
  notes: z.string().optional(),
});

export const updateDestinationSchema = z.object({
  activeMode: z.enum(['DIRECT', 'LANDING_PAGE']),
  directUrl: z.string().optional().nullable(),
  landingPageId: z.string().uuid().optional().nullable(),
});

export const assignCardSchema = z.object({
  cardId: z.string().uuid(),
  businessId: z.string().uuid(),
  notes: z.string().optional(),
});

export const updateCardStatusSchema = z.object({
  physicalStatus: z.enum(['BLANK', 'PROGRAMMED', 'VERIFIED', 'DAMAGED']).optional(),
  assignmentStatus: z.enum(['UNASSIGNED', 'ASSIGNED', 'SUSPENDED', 'RETIRED']).optional(),
  notes: z.string().optional(),
});

export type RegisterCardInput = z.infer<typeof registerCardSchema>;
export type UpdateDestinationInput = z.infer<typeof updateDestinationSchema>;
export type AssignCardInput = z.infer<typeof assignCardSchema>;
export type UpdateCardStatusInput = z.infer<typeof updateCardStatusSchema>;
