import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { validateBody } from "../../middlewares/validate.middleware.js";
import { postLead } from "./lead.controller.js";
import { createLeadSchema } from "./lead.validation.js";

export const leadRoute = Router();
leadRoute.use(rateLimit({ windowMs: 60 * 60 * 1000, limit: 5, standardHeaders: "draft-8", legacyHeaders: false }));
leadRoute.post("/", validateBody(createLeadSchema), postLead);