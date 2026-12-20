const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api/v1").replace(/\/$/, "");

export type Provider = "openai" | "anthropic" | "google" | "mistral" | "deepseek" | "groq";
export type TaskType = "chat" | "classification_extraction" | "summarization" | "code_generation" | "rag_qa" | "agentic";
export type QualityRequirement = "must_stay_frontier" | "good_enough" | "cheapest_that_works";

export type Workload = {
  provider: Provider;
  modelId: string;
  monthlyRequests: number;
  inputTokensPerRequest: number;
  outputTokensPerRequest: number;
  taskType: TaskType;
  qualityRequirement: QualityRequirement;
  cacheableInputSharePercent: number;
  batchEligibleSharePercent: number;
};

export type PriceModel = {
  provider: Provider;
  modelId: string;
  displayName: string;
  qualityTier: "frontier" | "mid" | "economy";
  inputUsdPerMillion: number;
  outputUsdPerMillion: number;
  checkedAt: string;
  sourceUrl: string;
};

export type CalculationLine = {
  workload: Workload;
  currentModel: { provider: Provider; modelId: string; displayName: string };
  recommendedModel: { provider: Provider; modelId: string; displayName: string };
  topOptions: Array<{ provider: Provider; modelId: string; displayName: string; qualityTier: string; estimatedMonthlyCost: number; inputUsdPerMillion: number; outputUsdPerMillion: number; sourceUrl: string; checkedAt: string }>;
  baselineMonthly: number;
  recommendedModelMonthly: number;
  optimizedMonthly: number;
  savings: { modelDowngrade: number; caching: number; batch: number; routing: number; committedCapacity: number; total: number };
  annualSavings: number;
  savingsPercent: number;
  assumptions: string[];
};

export type Calculation = {
  lines: CalculationLine[];
  totals: { baselineMonthly: number; optimizedMonthly: number; monthlySavings: number; annualSavings: number; savingsPercent: number };
  pricingCheckedAt: string;
};

export type SavedReport = { id: string; data: { calculation: Calculation }; createdAt: string };

type ApiEnvelope<T> = { data: T } | { error?: { message?: string; code?: string } };

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...init,
      headers: { "content-type": "application/json", ...init.headers },
      cache: "no-store",
    });
  } catch {
    throw new Error("Can’t reach the Cost Pilot API. Start the backend on port 4000 and try again.");
  }

  const body = (await response.json().catch(() => null)) as ApiEnvelope<T> | null;
  if (!response.ok || !body || !("data" in body)) {
    throw new Error((body && "error" in body && body.error?.message) || `Request failed (${response.status}).`);
  }
  return body.data;
}

export function formatUsd(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(value);
}
