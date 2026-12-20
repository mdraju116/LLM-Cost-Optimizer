import { env } from "../../config/env.js";
import { prisma } from "../../config/database.js";
import { ApiError } from "../../utils/ApiError.js";

export async function reserveDailyLlmBudget() {
  if (env.GEMINI_MAX_CALL_RESERVE_USD > env.GEMINI_DAILY_BUDGET_USD) {
    throw new ApiError(503, "LLM_BUDGET_CONFIG_ERROR", "The configured per-call reservation exceeds the daily limit.");
  }
  const day = new Date().toISOString().slice(0, 10);
  const dailyLimitMicroUsd = Math.floor(env.GEMINI_DAILY_BUDGET_USD * 1_000_000);
  const reserveMicroUsd = Math.ceil(env.GEMINI_MAX_CALL_RESERVE_USD * 1_000_000);

  await prisma.dailyLlmBudget.upsert({
    where: { day },
    create: { day, remainingMicroUsd: dailyLimitMicroUsd },
    update: {},
  });
  const reserved = await prisma.dailyLlmBudget.updateMany({
    where: { day, remainingMicroUsd: { gte: reserveMicroUsd } },
    data: { remainingMicroUsd: { decrement: reserveMicroUsd } },
  });
  if (reserved.count !== 1) {
    throw new ApiError(429, "LLM_BUDGET_EXHAUSTED", "The daily AI extraction budget has been reached.");
  }
}