import cors from "cors";
import express from "express";
import { createRequire } from "node:module";
import { env } from "./config/env.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import { notFoundMiddleware } from "./middlewares/not-found.middleware.js";
import { calculatorRoute } from "./modules/calculator/calculator.route.js";
import { intakeRoute } from "./modules/intake/intake.route.js";
import { leadRoute } from "./modules/leads/lead.route.js";
import { pricingRoute } from "./modules/pricing/pricing.route.js";
import { reportRoute } from "./modules/reports/report.route.js";

const require = createRequire(import.meta.url);
const helmet = require("helmet") as () => express.RequestHandler;

export const app = express();

app.disable("x-powered-by");
app.use(helmet());
app.use(cors({ origin: env.FRONTEND_ORIGIN }));
app.use(express.json({ limit: "64kb" }));

app.get("/", (_req, res) => res.json({ name: "Cost Pilot API", status: "ok", health: "/health", apiBase: "/api/v1" }));
app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.get("/api/v1", (_req, res) => res.json({
  name: "Cost Pilot API",
  version: 1,
  endpoints: [
    { method: "POST", path: "/api/v1/intake", description: "Extract workloads from a plain-English description." },
    { method: "GET", path: "/api/v1/pricing", description: "Get the model pricing catalog." },
    { method: "POST", path: "/api/v1/calculate", description: "Calculate workload costs and optimization estimates." },
    { method: "POST", path: "/api/v1/reports", description: "Create and save a report." },
    { method: "GET", path: "/api/v1/reports/:id", description: "Get a saved public report." },
    { method: "POST", path: "/api/v1/leads", description: "Save a lead and email the report PDF." },
  ],
}));
app.use("/api/v1/intake", intakeRoute);
app.use("/api/v1/pricing", pricingRoute);
app.use("/api/v1/calculate", calculatorRoute);
app.use("/api/v1/reports", reportRoute);
app.use("/api/v1/leads", leadRoute);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
