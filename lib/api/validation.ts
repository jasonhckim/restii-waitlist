import { z } from 'zod';

// Waitlist schemas
export const waitlistSchema = z.object({
  guestName: z.string().min(1, 'Guest name is required').max(100),
  guestPhone: z.string().min(10).max(20),
  partySize: z.number().int().min(1).max(20),
  isRegistered: z.boolean().optional(),
});

export const waitlistUpdateSchema = waitlistSchema.partial().extend({
  status: z.enum(['waiting', 'notified', 'confirmed', 'removed']).optional(),
});

export type WaitlistInput = z.infer<typeof waitlistSchema>;
export type WaitlistUpdateInput = z.infer<typeof waitlistUpdateSchema>;

// Query params helpers
export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export const idParamSchema = z.object({
  id: z.string().uuid('Invalid ID format'),
});
