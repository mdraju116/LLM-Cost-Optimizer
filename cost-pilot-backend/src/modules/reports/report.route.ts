import { Router } from "express";
import { validateBody } from "../../middlewares/validate.middleware.js";
import { getReport, postReport } from "./report.controller.js";
import { createReportSchema } from "./report.validation.js";

export const reportRoute = Router();
reportRoute.post("/", validateBody(createReportSchema), postReport);
reportRoute.get("/:id", getReport);