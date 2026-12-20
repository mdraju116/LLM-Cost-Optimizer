import { z } from "zod";

export const providerSchema = z.enum(["openai", "anthropic", "google", "mistral", "deepseek", "groq"]);
export const taskTypeSchema = z.enum([
  "chat",
  "classification_extraction",
  "summarization",
  "code_generation",
  "rag_qa",
  "agentic",
]);
export const qualityRequirementSchema = z.enum([
  "must_stay_frontier",
  "good_enough",
  "cheapest_that_works",
]);

export const workloadSchema = z.object({
  provider: providerSchema,
  modelId: z.string().min(1).max(120),
  monthlyRequests: z.number().finite().positive().max(1_000_000_000),
  inputTokensPerRequest: z.number().finite().nonnegative().max(10_000_000),
  outputTokensPerRequest: z.number().finite().nonnegative().max(10_000_000),
  taskType: taskTypeSchema,
  qualityRequirement: qualityRequirementSchema,
  cacheableInputSharePercent: z.number().finite().min(0).max(100).default(0),
  batchEligibleSharePercent: z.number().finite().min(0).max(100).default(0),
});

export const calculateRequestSchema = z.object({
  workloads: z.array(workloadSchema).min(1).max(50),
  committedCapacityDiscountPercent: z.number().finite().min(0).max(20).default(20),
});

export type WorkloadInput = z.infer<typeof workloadSchema>;
export type CalculateRequest = z.infer<typeof calculateRequestSchema>;