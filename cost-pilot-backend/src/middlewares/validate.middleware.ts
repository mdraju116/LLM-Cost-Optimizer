import type { RequestHandler } from "express";
import type { ZodType } from "zod";
import { ApiError } from "../utils/ApiError.js";

export function validateBody<T>(schema: ZodType<T>): RequestHandler {
  return (req, _res, next) => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      next(new ApiError(400, "VALIDATION_ERROR", "Request body is invalid.", parsed.error.flatten()));
      return;
    }
    req.body = parsed.data;
    next();
  };
}