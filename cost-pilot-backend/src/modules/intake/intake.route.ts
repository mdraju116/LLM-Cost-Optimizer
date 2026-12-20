import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { validateBody } from "../../middlewares/validate.middleware.js";
import { intakeRequestSchema } from "./intake.validation.js";
import { postIntake } from "./intake.controller.js";

export const intakeRoute = Router();
intakeRoute.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: "draft-8", legacyHeaders: false }));
intakeRoute.post("/", validateBody(intakeRequestSchema), postIntake);