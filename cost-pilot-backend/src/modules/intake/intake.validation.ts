import { z } from "zod";
import { env } from "../../config/env.js";
import { workloadSchema } from "../calculator/calculator.validation.js";

export const intakeRequestSchema = z.object({
  description: z.string().trim().min(10).max(env.MAX_INTAKE_CHARS),
});
export type IntakeRequest = z.infer<typeof intakeRequestSchema>;

export const inferredFieldSchema = z.object({
  workloadIndex: z.number().int().nonnegative(),
  field: z.string().min(1),
});

export const intakeResultSchema = z.object({
  workloads: z.array(workloadSchema).min(1).max(20),
  inferredFields: z.array(inferredFieldSchema).max(200),
});
export type IntakeResult = z.infer<typeof intakeResultSchema>;