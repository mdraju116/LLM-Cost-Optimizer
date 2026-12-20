import { pricingCatalog, type Provider } from "./catalog.js";

export function listPricing(provider?: Provider) {
  const models = provider
    ? pricingCatalog.filter((model) => model.provider === provider)
    : pricingCatalog;
  return {
    currency: "USD",
    unit: "per 1 million input/output tokens",
    checkedAt: "2026-12-20",
    models,
  };
}