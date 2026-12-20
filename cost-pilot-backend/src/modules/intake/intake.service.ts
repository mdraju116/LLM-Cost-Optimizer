import { GoogleGenAI } from "@google/genai";
import { z } from "zod";
import { env } from "../../config/env.js";
import { prisma } from "../../config/database.js";
import { ApiError } from "../../utils/ApiError.js";
import { pricingCatalog } from "../pricing/catalog.js";
import { reserveDailyLlmBudget } from "./budget.service.js";
import { intakeResultSchema, type IntakeResult } from "./intake.validation.js";

const systemPrompt = [
  "Convert the user's description into structured LLM workload lines.",
  "Do not calculate cost, savings, or model recommendations.",
  "Use only the allowed enums. Preserve supplied values exactly where possible.",
  "Mark every guessed or defaulted field in inferredFields using workloadIndex and field.",
  "If a value is missing, use a conservative default: 10000 monthly requests, 1000 input tokens, 300 output tokens, chat, good_enough, 0 cacheable share, 0 batch share.",
  "For an unknown current model use provider google and modelId gemini-3.8-flash, and mark both inferred.",
  "Return only data matching the provided JSON schema.",
].join(" ");

export async function extractWorkloads(description: string): Promise<IntakeResult> {
  if (!env.GEMINI_API_KEY) {
    throw new ApiError(503, "INTAKE_UNAVAILABLE", "AI intake is not configured. Enter workload details manually.");
  }
  const modelPrice = pricingCatalog.find(
    (model) => model.provider === "google" && model.modelId === env.GEMINI_MODEL,
  );
  if (!modelPrice) {
    throw new ApiError(503, "INTAKE_MODEL_UNPRICED", "The configured Gemini model has no verified price for budget enforcement.");
  }
  await reserveDailyLlmBudget();

  try {
    const ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: env.GEMINI_MODEL,
      contents: [{ role: "user", parts: [{ text: description }] }],
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseJsonSchema: z.toJSONSchema(intakeResultSchema),
        maxOutputTokens: 1024,
      },
    });
    if (!response.text) {
      throw new ApiError(502, "INTAKE_EMPTY_RESPONSE", "The AI service returned an empty response. Enter details manually.");
    }
    let parsedJson: unknown;
    try {
      parsedJson = JSON.parse(response.text);
    } catch {
      throw new ApiError(502, "INTAKE_INVALID_JSON", "The AI service returned invalid data. Enter details manually.");
    }
    const parsed = intakeResultSchema.safeParse(parsedJson);
    if (!parsed.success) {
      throw new ApiError(502, "INTAKE_SCHEMA_MISMATCH", "The AI service returned data that did not match the workload schema. Enter details manually.");
    }
    const usage = response.usageMetadata;
    if (usage) {
      const inputCost = ((usage.promptTokenCount ?? 0) * modelPrice.inputUsdPerMillion) / 1_000_000;
      const outputCost = ((usage.candidatesTokenCount ?? 0) * modelPrice.outputUsdPerMillion) / 1_000_000;
      const day = new Date().toISOString().slice(0, 10);
      await prisma.dailyLlmBudget.update({
        where: { day },
        data: { spentUsd: { increment: inputCost + outputCost } },
      });
    }
    return parsed.data;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(502, "INTAKE_PROVIDER_ERROR", "AI intake failed. Enter workload details manually.");
  }
}