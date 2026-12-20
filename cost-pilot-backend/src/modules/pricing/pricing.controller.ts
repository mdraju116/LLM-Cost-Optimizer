import type { RequestHandler } from "express";
import { pricingQuerySchema } from "./pricing.validation.js";
import { listPricing } from "./pricing.service.js";

export const getPricing: RequestHandler = (req, res, next) => {
  const parsed = pricingQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: { code: "VALIDATION_ERROR", message: "Unsupported provider filter." } });
    return;
  }
  try {
    res.json({ data: listPricing(parsed.data.provider) });
  } catch (error) {
    next(error);
  }
};