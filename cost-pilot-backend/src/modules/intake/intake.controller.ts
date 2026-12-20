import type { RequestHandler } from "express";
import { extractWorkloads } from "./intake.service.js";
import type { IntakeRequest } from "./intake.validation.js";

export const postIntake: RequestHandler = async (req, res, next) => {
  try {
    const result = await extractWorkloads((req.body as IntakeRequest).description);
    res.status(200).json({ data: result });
  } catch (error) {
    next(error);
  }
};