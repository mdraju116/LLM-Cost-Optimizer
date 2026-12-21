import { describe, expect, it } from "vitest";
import { ApiError } from "../src/utils/ApiError.js";
import { calculateCosts, calculateModelSpend, optimizeWorkload } from "../src/modules/calculator/calculator.service.js";
import { pricingCatalog } from "../src/modules/pricing/catalog.js";
import type { WorkloadInput } from "../src/modules/calculator/calculator.validation.js";

const workload: WorkloadInput = {
  provider: "openai",
  modelId: "gpt-6.3-astra",
  monthlyRequests: 1000,
  inputTokensPerRequest: 1000,
  outputTokensPerRequest: 1000,
  taskType: "chat",
  qualityRequirement: "good_enough",
  cacheableInputSharePercent: 0,
  batchEligibleSharePercent: 0,
};

describe("calculator service", () => {
  it("calculates input and output spend using per-million rates", () => {
    const result = optimizeWorkload({ ...workload, modelId: "gpt-6-luna" }, 0);
    expect(result.baselineMonthly).toBe(0.6);
  });

  it("rejects a provider/model pair absent from the verified catalog", () => {
    expect(() => optimizeWorkload({ ...workload, modelId: "unlisted-model" }, 0)).toThrow(ApiError);
  });

  it("returns independent lines and sums totals for multiple workloads", () => {
    const result = calculateCosts({
      workloads: [workload, { ...workload, modelId: "claude-opus-5-5", provider: "anthropic" }],
      committedCapacityDiscountPercent: 0,
    });
    expect(result.lines).toHaveLength(2);
    expect(result.totals.baselineMonthly).toBe(72);
  });

  it("keeps recommendations in the frontier tier when required", () => {
    const result = optimizeWorkload({ ...workload, qualityRequirement: "must_stay_frontier" }, 0);
    expect(result.recommendedModel.provider).toBe("groq");
    expect(result.recommendedModel.modelId).toBe("openai/gpt-oss-120b");
  });

  it("does not apply batch pricing when the model has no published batch rate", () => {
    const deepSeekFlash = pricingCatalog.find((model) => model.modelId === "deepseek-flash");
    expect(deepSeekFlash).toBeDefined();
    const withoutBatch = calculateModelSpend(deepSeekFlash!, 1_000_000, 1_000_000, 0, 0);
    const withBatchShare = calculateModelSpend(deepSeekFlash!, 1_000_000, 1_000_000, 0, 0.5);
    expect(withBatchShare).toBe(withoutBatch);
  });
});