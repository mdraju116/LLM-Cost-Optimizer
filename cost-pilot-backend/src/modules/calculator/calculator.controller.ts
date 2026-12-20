import type { RequestHandler } from "express";
import { calculateCosts } from "./calculator.service.js";
import type { CalculateRequest } from "./calculator.validation.js";

export const postCalculate: RequestHandler = (req, res, next) => {
  try {
    const result = calculateCosts(req.body as CalculateRequest);
    res.status(200).json({ data: result });
  } catch (error) {
    next(error);
  }
};