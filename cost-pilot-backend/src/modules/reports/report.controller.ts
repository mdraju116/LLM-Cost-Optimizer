import type { RequestHandler } from "express";
import { ApiError } from "../../utils/ApiError.js";
import { createReport, getPublicReport } from "./report.service.js";
import type { CreateReportInput } from "./report.validation.js";

export const postReport: RequestHandler = async (req, res, next) => {
  try {
    const result = await createReport(req.body as CreateReportInput);
    res.status(201).json({ data: result });
  } catch (error) {
    next(error);
  }
};

export const getReport: RequestHandler = async (req, res, next) => {
  try {
    const routeId = req.params.id;
    const id = Array.isArray(routeId) ? routeId[0] : routeId;
    if (typeof id !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
      throw new ApiError(400, "INVALID_REPORT_ID", "Report ID must be a valid public identifier.");
    }
    const report = await getPublicReport(id);
    res.status(200).json({ data: report });
  } catch (error) {
    next(error);
  }
};