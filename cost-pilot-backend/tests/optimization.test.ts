import { describe, expect, it } from "vitest";
import { calculateModelSpend, optimizeWorkload } from "../src/modules/calculator/calculator.service.js";
import { pricingCatalog } from "../src/modules/pricing/catalog.js";
import type { WorkloadInput } from "../src/modules/calculator/calculator.validation.js";

const base: WorkloadInput = {
  provider: "openai",
  modelId: "gpt-6.3-astra",
  monthlyRequests: 100_000,
  inputTokensPerRequest: 1000,
  outputTokensPerRequest: 300,
  taskType: "classification_extraction",
  qualityRequirement: "good_enough",
  cacheableInputSharePercent: 50,
  batchEligibleSharePercent: 50,
};

describe("optimization lever sequencing", () => {
  it("keeps lever totals equal to total savings without overlap", () => {
    const result = optimizeWorkload(base, 20);
    const leverTotal = Object.entries(result.savings)
      .filter(([key]) => key !== "total")
      .reduce((sum, [, value]) => sum + value, 0);
    expect(leverTotal).toBeCloseTo(result.savings.total, 5);
  });

  it("routes simple tasks by 30 percent and does not route hard tasks", () => {
    const result = optimizeWorkload(base, 0);
    expect(result.assumptions.some((assumption) => assumption.includes("30%"))).toBe(true);
    const hardTask = optimizeWorkload({ ...base, taskType: "agentic" }, 0);
    expect(hardTask.assumptions.some((assumption) => assumption.includes("30%"))).toBe(false);
  });

  it("applies committed capacity to the post-lever remainder", () => {
    const withoutCapacity = optimizeWorkload(base, 0);
    const withCapacity = optimizeWorkload(base, 20);
    expect(withCapacity.savings.committedCapacity).toBeCloseTo(withoutCapacity.optimizedMonthly * 0.2, 5);
    expect(withCapacity.optimizedMonthly).toBeCloseTo(withoutCapacity.optimizedMonthly * 0.8, 5);
  });

  it("uses caching and batch rates as disjoint traffic buckets", () => {
    const model = pricingCatalog.find((entry) => entry.modelId === "gpt-6.3-astra")!;
    const inputTokens = 1_000_000;
    const outputTokens = 1_000_000;
    const standard = calculateModelSpend(model, inputTokens, outputTokens, 0, 0);
    const withBoth = calculateModelSpend(model, inputTokens, outputTokens, 0.5, 0.5);
    const cacheOnly = calculateModelSpend(model, inputTokens, outputTokens, 0.5, 0);
    const batchOnly = calculateModelSpend(model, inputTokens, outputTokens, 0, 0.5);
    expect(standard - withBoth).toBeGreaterThan(0);
    expect(standard - withBoth).toBeLessThan((standard - cacheOnly) + (standard - batchOnly));
  });
});