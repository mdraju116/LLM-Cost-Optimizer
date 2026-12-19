export const DEMO_REPORT_VERSION = 1;

export type DemoModel = "Advanced" | "Balanced" | "Lightweight";

export type DemoReport = {
  version: number;
  monthlyRequests: number;
  inputTokensPerRequest: number;
  outputTokensPerRequest: number;
  cacheableShare: number;
  batchEligibleShare: number;
  currentModel: DemoModel;
  recommendedModel: DemoModel;
  baselineMonthly: number;
  optimizedMonthly: number;
  modelSavings: number;
  cacheSavings: number;
  batchSavings: number;
  annualSavings: number;
  savingsPercent: number;
};

export const demoModels: Record<DemoModel, { input: number; output: number }> = {
  Advanced: { input: 4, output: 12 },
  Balanced: { input: 1.5, output: 6 },
  Lightweight: { input: 0.4, output: 1.6 },
};

const modelOrder: DemoModel[] = ["Advanced", "Balanced", "Lightweight"];
const CACHE_DISCOUNT = 0.75;
const BATCH_DISCOUNT = 0.5;

function workloadCost(
  model: DemoModel,
  requests: number,
  inputTokensPerRequest: number,
  outputTokensPerRequest: number,
) {
  const rates = demoModels[model];
  const inputTokens = requests * inputTokensPerRequest;
  const outputTokens = requests * outputTokensPerRequest;

  return (inputTokens * rates.input + outputTokens * rates.output) / 1_000_000;
}

export function calculateDemoReport(input: {
  monthlyRequests: number;
  inputTokensPerRequest: number;
  outputTokensPerRequest: number;
  cacheableShare: number;
  batchEligibleShare: number;
  currentModel: DemoModel;
}): DemoReport {
  const currentIndex = modelOrder.indexOf(input.currentModel);
  const recommendedModel = modelOrder[Math.min(currentIndex + 1, modelOrder.length - 1)];
  const baselineMonthly = workloadCost(
    input.currentModel,
    input.monthlyRequests,
    input.inputTokensPerRequest,
    input.outputTokensPerRequest,
  );
  const beforeLevers = workloadCost(
    recommendedModel,
    input.monthlyRequests,
    input.inputTokensPerRequest,
    input.outputTokensPerRequest,
  );
  const modelSavings = Math.max(0, baselineMonthly - beforeLevers);
  const cacheBase =
    (input.monthlyRequests * input.inputTokensPerRequest * demoModels[recommendedModel].input) /
    1_000_000;
  const cacheSavings = cacheBase * (input.cacheableShare / 100) * CACHE_DISCOUNT;
  const afterCaching = Math.max(0, beforeLevers - cacheSavings);
  const batchSavings = afterCaching * (input.batchEligibleShare / 100) * BATCH_DISCOUNT;
  const optimizedMonthly = Math.max(0, afterCaching - batchSavings);
  const savings = Math.max(0, baselineMonthly - optimizedMonthly);

  return {
    version: DEMO_REPORT_VERSION,
    ...input,
    recommendedModel,
    baselineMonthly,
    optimizedMonthly,
    modelSavings,
    cacheSavings,
    batchSavings,
    annualSavings: savings * 12,
    savingsPercent: baselineMonthly > 0 ? (savings / baselineMonthly) * 100 : 0,
  };
}

export const sampleDemoReport = calculateDemoReport({
  monthlyRequests: 120_000,
  inputTokensPerRequest: 850,
  outputTokensPerRequest: 230,
  cacheableShare: 35,
  batchEligibleShare: 40,
  currentModel: "Advanced",
});

export function formatUsd(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function isDemoReport(value: unknown): value is DemoReport {
  if (!value || typeof value !== "object") return false;
  const report = value as Partial<DemoReport>;
  return (
    report.version === DEMO_REPORT_VERSION &&
    typeof report.monthlyRequests === "number" &&
    typeof report.baselineMonthly === "number" &&
    typeof report.optimizedMonthly === "number" &&
    typeof report.annualSavings === "number" &&
    typeof report.currentModel === "string" &&
    typeof report.recommendedModel === "string"
  );
}
