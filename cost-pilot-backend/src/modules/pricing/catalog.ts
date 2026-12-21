export type Provider = "openai" | "anthropic" | "google" | "mistral" | "deepseek" | "groq";
export type QualityTier = "frontier" | "mid" | "economy";

export type PriceRecord = {
  provider: Provider;
  modelId: string;
  displayName: string;
  qualityTier: QualityTier;
  inputUsdPerMillion: number;
  outputUsdPerMillion: number;
  cachedInputUsdPerMillion?: number;
  cacheWriteUsdPerMillion?: number;
  batchInputUsdPerMillion?: number;
  batchOutputUsdPerMillion?: number;
  checkedAt: string;
  sourceUrl: string;
  notes?: string;
};

const CHECKED_AT = "2026-12-20";
const OPENAI = "https://developers.openai.com/api/docs/pricing";
const ANTHROPIC = "https://platform.claude.com/docs/en/about-claude/pricing";
const GOOGLE = "https://ai.google.dev/gemini-api/docs/pricing";
const MISTRAL = "https://docs.mistral.ai/inference/pricing";
const DEEPSEEK = "https://api-docs.deepseek.com/quick_start/pricing/";
const GROQ = "https://console.groq.com/docs/models";
const GROQ_CHECKED_AT = "2026-12-21";

export const pricingCatalog: PriceRecord[] = [
  { provider: "openai", modelId: "gpt-6.3-astra", displayName: "GPT-6.3 Astra", qualityTier: "frontier", inputUsdPerMillion: 8, outputUsdPerMillion: 40, cachedInputUsdPerMillion: 0.4, cacheWriteUsdPerMillion: 10, batchInputUsdPerMillion: 4, batchOutputUsdPerMillion: 20, checkedAt: CHECKED_AT, sourceUrl: OPENAI },
  { provider: "openai", modelId: "gpt-6.2-sol", displayName: "GPT-6.2 Sol", qualityTier: "mid", inputUsdPerMillion: 2, outputUsdPerMillion: 10, cachedInputUsdPerMillion: 0.1, cacheWriteUsdPerMillion: 2.5, batchInputUsdPerMillion: 1, batchOutputUsdPerMillion: 5, checkedAt: CHECKED_AT, sourceUrl: OPENAI },
  { provider: "openai", modelId: "gpt-6-luna", displayName: "GPT-6 Luna", qualityTier: "economy", inputUsdPerMillion: 0.1, outputUsdPerMillion: 0.5, cachedInputUsdPerMillion: 0.01, cacheWriteUsdPerMillion: 0.125, batchInputUsdPerMillion: 0.05, batchOutputUsdPerMillion: 0.25, checkedAt: CHECKED_AT, sourceUrl: OPENAI },
  { provider: "anthropic", modelId: "claude-opus-5-5", displayName: "Claude Opus 5.5", qualityTier: "frontier", inputUsdPerMillion: 4, outputUsdPerMillion: 20, cachedInputUsdPerMillion: 0.2, cacheWriteUsdPerMillion: 5, batchInputUsdPerMillion: 2, batchOutputUsdPerMillion: 10, checkedAt: CHECKED_AT, sourceUrl: ANTHROPIC },
  { provider: "anthropic", modelId: "claude-sonnet-5-5", displayName: "Claude Sonnet 5.5", qualityTier: "mid", inputUsdPerMillion: 2, outputUsdPerMillion: 10, cachedInputUsdPerMillion: 0.1, cacheWriteUsdPerMillion: 2.5, batchInputUsdPerMillion: 1, batchOutputUsdPerMillion: 5, checkedAt: CHECKED_AT, sourceUrl: ANTHROPIC },
  { provider: "anthropic", modelId: "claude-haiku-5-5", displayName: "Claude Haiku 5.5", qualityTier: "economy", inputUsdPerMillion: 0.1, outputUsdPerMillion: 0.5, cachedInputUsdPerMillion: 0.01, cacheWriteUsdPerMillion: 0.125, batchInputUsdPerMillion: 0.05, batchOutputUsdPerMillion: 0.25, checkedAt: CHECKED_AT, sourceUrl: ANTHROPIC, notes: "Input pricing shown is for prompts up to 100,000 tokens." },
  { provider: "google", modelId: "gemini-4-carbon", displayName: "Gemini 4 Carbon", qualityTier: "frontier", inputUsdPerMillion: 4, outputUsdPerMillion: 20, cachedInputUsdPerMillion: 0.2, batchInputUsdPerMillion: 2, batchOutputUsdPerMillion: 10, checkedAt: CHECKED_AT, sourceUrl: GOOGLE, notes: "Implicit caching only; cache-write price and hit eligibility are provider controlled." },
  { provider: "google", modelId: "gemini-3.8-flash", displayName: "Gemini 3.8 Flash", qualityTier: "mid", inputUsdPerMillion: 0.75, outputUsdPerMillion: 3.75, cachedInputUsdPerMillion: 0.075, batchInputUsdPerMillion: 0.375, batchOutputUsdPerMillion: 1.875, checkedAt: CHECKED_AT, sourceUrl: GOOGLE, notes: "Introductory rates end 2026-12-31; standard rates double starting 2027-01-01." },
  { provider: "google", modelId: "gemini-3.1-flash-lite", displayName: "Gemini 3.1 Flash-Lite", qualityTier: "economy", inputUsdPerMillion: 0.25, outputUsdPerMillion: 1.5, cachedInputUsdPerMillion: 0.025, batchInputUsdPerMillion: 0.125, batchOutputUsdPerMillion: 0.75, checkedAt: CHECKED_AT, sourceUrl: GOOGLE },
  { provider: "mistral", modelId: "mistral-large-4", displayName: "Mistral Large 4", qualityTier: "frontier", inputUsdPerMillion: 0.7, outputUsdPerMillion: 2.1, cachedInputUsdPerMillion: 0.07, batchInputUsdPerMillion: 0.35, batchOutputUsdPerMillion: 1.05, checkedAt: CHECKED_AT, sourceUrl: MISTRAL },
  { provider: "mistral", modelId: "mistral-small-2603", displayName: "Mistral Small 4", qualityTier: "mid", inputUsdPerMillion: 0.15, outputUsdPerMillion: 0.6, batchInputUsdPerMillion: 0.075, batchOutputUsdPerMillion: 0.3, checkedAt: CHECKED_AT, sourceUrl: MISTRAL },
  { provider: "mistral", modelId: "ministral-3b-2512", displayName: "Ministral 3 3B", qualityTier: "economy", inputUsdPerMillion: 0.1, outputUsdPerMillion: 0.1, batchInputUsdPerMillion: 0.05, batchOutputUsdPerMillion: 0.05, checkedAt: CHECKED_AT, sourceUrl: MISTRAL },
  { provider: "deepseek", modelId: "deepseek-v4-pro", displayName: "DeepSeek V4 Pro", qualityTier: "frontier", inputUsdPerMillion: 1.32, outputUsdPerMillion: 3.96, cachedInputUsdPerMillion: 0.044, checkedAt: CHECKED_AT, sourceUrl: DEEPSEEK, notes: "Uses conservative peak rates. Official off-peak rates are 50% lower." },
  { provider: "deepseek", modelId: "deepseek-flash", displayName: "DeepSeek V4.1 Flash", qualityTier: "economy", inputUsdPerMillion: 0.3, outputUsdPerMillion: 1.2, cachedInputUsdPerMillion: 0.006, checkedAt: CHECKED_AT, sourceUrl: DEEPSEEK, notes: "Uses conservative peak rates. Official off-peak rates are 50% lower; only two priced model families are listed by the provider." },
  { provider: "groq", modelId: "openai/gpt-oss-120b", displayName: "GPT-OSS 120B (Groq)", qualityTier: "frontier", inputUsdPerMillion: 0.15, outputUsdPerMillion: 0.60, checkedAt: GROQ_CHECKED_AT, sourceUrl: GROQ, notes: "Provisional frontier placement based on model scale and provider-described capabilities; validate for each workload." },
  { provider: "groq", modelId: "llama-3.3-70b-versatile", displayName: "Llama 3.3 70B (Groq)", qualityTier: "mid", inputUsdPerMillion: 0.59, outputUsdPerMillion: 0.79, checkedAt: GROQ_CHECKED_AT, sourceUrl: GROQ, notes: "Provisional mid-tier placement; validate for each workload." },
  { provider: "groq", modelId: "llama-3.1-8b-instant", displayName: "Llama 3.1 8B (Groq)", qualityTier: "economy", inputUsdPerMillion: 0.05, outputUsdPerMillion: 0.08, checkedAt: GROQ_CHECKED_AT, sourceUrl: GROQ, notes: "Provisional economy placement; validate for each workload." },
];
