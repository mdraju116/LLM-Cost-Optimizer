import { z } from "zod";

export const createLeadSchema = z.object({
  email: z.email().max(254),
  companyName: z.string().trim().max(160).optional(),
  role: z.string().trim().max(120).optional(),
  monthlySpendBand: z.enum(["under_1k", "1k_5k", "5k_20k", "20k_100k", "over_100k", "prefer_not_to_say"]).optional(),
  reportPublicId: z.string().uuid().optional(),
});
export type CreateLeadInput = z.infer<typeof createLeadSchema>;