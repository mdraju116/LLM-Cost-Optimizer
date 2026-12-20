import { z } from "zod";

export const pricingQuerySchema = z.object({
  provider: z.enum(["openai", "anthropic", "google", "mistral", "deepseek", "groq"]).optional(),
});