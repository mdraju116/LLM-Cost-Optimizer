import { z } from "zod";
import { calculateRequestSchema } from "../calculator/calculator.validation.js";

export const createReportSchema = calculateRequestSchema;
export type CreateReportInput = ReturnType<typeof createReportSchema.parse>;
export const reportIdSchema = z.string().uuid();