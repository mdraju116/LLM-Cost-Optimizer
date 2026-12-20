import { Router } from "express";
import { getPricing } from "./pricing.controller.js";

export const pricingRoute = Router();
pricingRoute.get("/", getPricing);