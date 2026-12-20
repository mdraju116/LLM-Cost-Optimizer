import { Router } from "express";
import { postCalculate } from "./calculator.controller.js";
import { validateBody } from "../../middlewares/validate.middleware.js";
import { calculateRequestSchema } from "./calculator.validation.js";

export const calculatorRoute = Router();
calculatorRoute.post("/", validateBody(calculateRequestSchema), postCalculate);