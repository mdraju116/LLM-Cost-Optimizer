import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  DATABASE_URL: z.string().url().default("postgresql://postgres:postgres@localhost:5432/cost_pilot?schema=public"),
  FRONTEND_ORIGIN: z.string().url().default("http://localhost:3000"),
  GEMINI_API_KEY: z.string().optional().default(""),
  GEMINI_MODEL: z.enum(["gemini-3.8-flash", "gemini-3.1-flash-lite", "gemini-4-carbon"]).default("gemini-3.1-flash-lite"),
  GEMINI_DAILY_BUDGET_USD: z.coerce.number().positive().max(5).default(5),
  GEMINI_MAX_CALL_RESERVE_USD: z.coerce.number().positive().default(0.1),
  MAX_INTAKE_CHARS: z.coerce.number().int().min(100).max(10000).default(4000),
  REPORT_BASE_URL: z.string().url().default("http://localhost:3000"),
  EMAIL_HOST: z.string().min(1).default("smtp.gmail.com"),
  EMAIL_PORT: z.coerce.number().int().min(1).max(65535).default(465),
  EMAIL_USER: z.string().email().optional().or(z.literal("")).default(""),
  EMAIL_PASSWORD: z.string().optional().default(""),
  EMAIL_FROM: z.string().trim().default(""),
});

export const env = envSchema.parse(process.env);
