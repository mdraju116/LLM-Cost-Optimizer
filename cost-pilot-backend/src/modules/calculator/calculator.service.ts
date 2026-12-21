import { ApiError } from "../../utils/ApiError.js";
import { pricingCatalog, type PriceRecord, type QualityTier } from "../pricing/catalog.js";
import type { CalculateRequest, WorkloadInput } from "./calculator.validation.js";

const tierRank: Record<QualityTier, number> = { frontier: 0, mid: 1, economy: 2 };
const ROUTING_SHARE = 0.3;
const EASY_TASKS = new Set(["classification_extraction", "summarization"]);

export function calculateModelSpend(
  model: PriceRecord,
  inputTokens: number,
  outputTokens: number,
  cacheShare: number,
  batchShare: number,
): number {
  const canCache = model.cachedInputUsdPerMillion !== undefined;
  const canBatch = model.batchInputUsdPerMillion !== undefined && model.batchOutputUsdPerMillion !== undefined;
  const appliedCacheShare = canCache ? cacheShare : 0;
  const appliedBatchInputShare = canBatch ? batchShare * (1 - appliedCacheShare) : 0;
  const standardInputShare = Math.max(0, 1 - appliedCacheShare - appliedBatchInputShare);
  const inputCost =
    (inputTokens *
      (standardInputShare * model.inputUsdPerMillion +
        appliedCacheShare * (model.cachedInputUsdPerMillion ?? model.inputUsdPerMillion) +
        appliedBatchInputShare * (model.batchInputUsdPerMillion ?? model.inputUsdPerMillion))) /
    1_000_000;
  const appliedBatchOutputShare = canBatch ? batchShare : 0;
  const outputCost =
    (outputTokens *
      ((1 - appliedBatchOutputShare) * model.outputUsdPerMillion +
        appliedBatchOutputShare * (model.batchOutputUsdPerMillion ?? model.outputUsdPerMillion))) /
    1_000_000;
  return inputCost + outputCost;
}

function allowedTier(model: PriceRecord, workload: WorkloadInput): boolean {
  if (workload.qualityRequirement === "must_stay_frontier") return model.qualityTier === "frontier";
  if (workload.qualityRequirement === "good_enough") return model.qualityTier !== "economy";
  return true;
}

function findModel(provider: string, modelId: string): PriceRecord {
  const model = pricingCatalog.find((entry) => entry.provider === provider && entry.modelId === modelId);
  if (!model) {
    throw new ApiError(400, "UNKNOWN_MODEL", "The selected provider/model pair is not in the verified price catalog.");
  }
  return model;
}

export function optimizeWorkload(workload: WorkloadInput, capacityDiscountPercent = 20) {
  const current = findModel(workload.provider, workload.modelId);
  const inputTokens = workload.monthlyRequests * workload.inputTokensPerRequest;
  const outputTokens = workload.monthlyRequests * workload.outputTokensPerRequest;
  const eligible = pricingCatalog.filter((model) => allowedTier(model, workload));
  const candidates = eligible
    .map((model) => ({
      model,
      cost: calculateModelSpend(model, inputTokens, outputTokens, 0, 0),
    }))
    .sort((a, b) => a.cost - b.cost);
  const recommended = candidates[0]?.model ?? current;
  const initialCost = calculateModelSpend(current, inputTokens, outputTokens, 0, 0);
  const afterDowngrade = calculateModelSpend(recommended, inputTokens, outputTokens, 0, 0);
  const afterCache = calculateModelSpend(
    recommended,
    inputTokens,
    outputTokens,
    workload.cacheableInputSharePercent / 100,
    0,
  );
  const afterBatchAndCache = calculateModelSpend(
    recommended,
    inputTokens,
    outputTokens,
    workload.cacheableInputSharePercent / 100,
    workload.batchEligibleSharePercent / 100,
  );

  const canRoute =
    EASY_TASKS.has(workload.taskType) &&
    workload.qualityRequirement !== "must_stay_frontier" &&
    recommended.qualityTier !== "economy";
  const economy = canRoute
    ? pricingCatalog
        .filter((model) => model.qualityTier === "economy")
        .sort((a, b) => calculateModelSpend(a, inputTokens, outputTokens, 0, 0) - calculateModelSpend(b, inputTokens, outputTokens, 0, 0))[0]
    : undefined;
  const routingShare = economy ? ROUTING_SHARE : 0;
  const afterRouting = economy
    ? afterBatchAndCache * (1 - routingShare) +
      calculateModelSpend(
        economy,
        inputTokens * routingShare,
        outputTokens * routingShare,
        workload.cacheableInputSharePercent / 100,
        workload.batchEligibleSharePercent / 100,
      )
    : afterBatchAndCache;
  const capacitySavings = afterRouting * (capacityDiscountPercent / 100);
  const optimizedMonthly = Math.max(0, afterRouting - capacitySavings);

  const topOptions = candidates.slice(0, 3).map(({ model, cost }) => ({
    provider: model.provider,
    modelId: model.modelId,
    displayName: model.displayName,
    qualityTier: model.qualityTier,
    estimatedMonthlyCost: roundMoney(cost),
    inputUsdPerMillion: model.inputUsdPerMillion,
    outputUsdPerMillion: model.outputUsdPerMillion,
    sourceUrl: model.sourceUrl,
    checkedAt: model.checkedAt,
  }));

  return {
    workload,
    currentModel: { provider: current.provider, modelId: current.modelId, displayName: current.displayName },
    recommendedModel: { provider: recommended.provider, modelId: recommended.modelId, displayName: recommended.displayName },
    topOptions,
    baselineMonthly: roundMoney(initialCost),
    recommendedModelMonthly: roundMoney(afterDowngrade),
    optimizedMonthly: roundMoney(optimizedMonthly),
    savings: {
      modelDowngrade: roundMoney(initialCost - afterDowngrade),
      caching: roundMoney(afterDowngrade - afterCache),
      batch: roundMoney(afterCache - afterBatchAndCache),
      routing: roundMoney(afterBatchAndCache - afterRouting),
      committedCapacity: roundMoney(capacitySavings),
      total: roundMoney(initialCost - optimizedMonthly),
    },
    annualSavings: roundMoney((initialCost - optimizedMonthly) * 12),
    savingsPercent: initialCost > 0 ? roundMoney(((initialCost - optimizedMonthly) / initialCost) * 100) : 0,
    assumptions: [
      "Cache savings apply to the stated repeated-prefix share at the listed cached-input price; cache setup and storage fees are excluded where the input does not specify cache lifetime.",
      "Batch traffic and cached traffic are modeled as disjoint buckets; batch rates apply only when published in the selected model's catalog.",
      economy
        ? "For classification/extraction or summarization, 30% of traffic is routed to an economy model when the quality requirement permits it."
        : "No routing split is applied to this task and quality combination.",
      "Committed capacity is an illustrative 20% discount on remaining spend, not a provider quote.",
    ],
  };
}

export function calculateCosts(input: CalculateRequest) {
  const lines = input.workloads.map((workload) =>
    optimizeWorkload(workload, input.committedCapacityDiscountPercent),
  );
  const sum = (key: "baselineMonthly" | "optimizedMonthly" | "annualSavings") =>
    roundMoney(lines.reduce((total, line) => total + line[key], 0));
  const baselineMonthly = sum("baselineMonthly");
  const optimizedMonthly = sum("optimizedMonthly");
  return {
    lines,
    totals: {
      baselineMonthly,
      optimizedMonthly,
      monthlySavings: roundMoney(baselineMonthly - optimizedMonthly),
      annualSavings: sum("annualSavings"),
      savingsPercent: baselineMonthly > 0 ? roundMoney(((baselineMonthly - optimizedMonthly) / baselineMonthly) * 100) : 0,
    },
    pricingCheckedAt: "2026-12-21",
  };
}

function roundMoney(value: number) {
  return Math.round((value + Number.EPSILON) * 1_000_000) / 1_000_000;
}