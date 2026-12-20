import cors from "cors";
import express from "express";
import helmet from "helmet";
import { env } from "./config/env.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import { notFoundMiddleware } from "./middlewares/not-found.middleware.js";
import { calculatorRoute } from "./modules/calculator/calculator.route.js";
import { intakeRoute } from "./modules/intake/intake.route.js";
import { leadRoute } from "./modules/leads/lead.route.js";
import { pricingRoute } from "./modules/pricing/pricing.route.js";
import { reportRoute } from "./modules/reports/report.route.js";

export const app = express();

app.disable("x-powered-by");
app.use(helmet());
app.use(cors({ origin: env.FRONTEND_ORIGIN }));
app.use(express.json({ limit: "64kb" }));

app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/v1/intake", intakeRoute);
app.use("/api/v1/pricing", pricingRoute);
app.use("/api/v1/calculate", calculatorRoute);
app.use("/api/v1/reports", reportRoute);
app.use("/api/v1/leads", leadRoute);

app.use(notFoundMiddleware);
app.use(errorMiddleware);