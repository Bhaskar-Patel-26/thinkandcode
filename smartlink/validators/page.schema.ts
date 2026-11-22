import { z } from 'zod';

export const saveModuleSchema = z.object({
  id: z.string().uuid().optional(),
  type: z.enum([
    'REVIEW',
    'MENU',
    'SOCIAL',
    'WHATSAPP',
    'CONTACT',
    'WEBSITE',
    'MAPS',
    'BOOKING',
    'OFFERS',
  ]),
  title: z.string().min(1, 'Title is required'),
  subtitle: z.string().optional().nullable(),
  configJson: z.record(z.string(), z.any()),
  order: z.number().int().default(0),
  isVisible: z.boolean().default(true),
});

export const savePageSchema = z.object({
  title: z.string().min(2, 'Page title must be at least 2 characters'),
  slug: z
    .string()
    .min(2)
    .max(60)
    .regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens'),
  description: z.string().optional().nullable(),
  logoUrl: z.string().optional().nullable(),
  profileImageUrl: z.string().optional().nullable(),
  coverImageUrl: z.string().optional().nullable(),
  themeColor: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Theme color must be a valid hex code'),
  backgroundColor: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Background color must be a valid hex code'),
  buttonStyle: z.string().default('rounded-xl'),
  isPublished: z.boolean().default(true),
  modules: z.array(saveModuleSchema).optional(),
});

export type SaveModuleInput = z.infer<typeof saveModuleSchema>;
export type SavePageInput = z.infer<typeof savePageSchema>;
