import { z } from "zod";

export const createCommerceSchema = z.object({
  name: z.string().min(2),
  category: z.string().min(2),
  description: z.string().min(5),
  logoUrl: z.string().url().optional(),
  primaryColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/).optional()
});

export const createClientSchema = z.object({
  fullName: z.string().min(2),
  phone: z.string().min(5),
  email: z.string().email().optional(),
  points: z.number().int().min(0).optional(),
  visitsCount: z.number().int().min(0).optional()
});

export const createRewardSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(5),
  requiredPoints: z.number().int().positive(),
  isActive: z.boolean().optional()
});

export const registerVisitSchema = z.object({
  amount: z.number().nonnegative().optional(),
  pointsEarned: z.number().int().positive().default(10)
});

export const inactiveDaysSchema = z.coerce.number().int().positive().default(30);

