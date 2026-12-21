# Architecture

## Implemented stack

- **Frontend:** Next.js App Router, React, TypeScript, and Tailwind CSS, deployed at [costpilot-meterline.vercel.app](https://costpilot-meterline.vercel.app/).
- **Backend:** Express and TypeScript in the separate `cost-pilot-backend` project, deployed at [cost-pilot-backend.vercel.app](https://cost-pilot-backend.vercel.app/).
- **Database:** PostgreSQL on Neon, accessed with Prisma and the PostgreSQL adapter.
- **Validation:** Zod schemas validate request bodies and Gemini output at the backend boundary.
- **LLM extraction:** Gemini through `@google/genai`; configured default model is `gemini-3.1-flash-lite`.
- **Email:** Nodemailer over Gmail SMTP. PDFKit renders the report attachment in memory.
- **Hosting:** Vercel hosts the frontend and Express backend as separate projects.

### Stack choice and trade-offs

Next.js with React and TypeScript was chosen because the product needs a responsive public landing page, calculator, and shareable report routes with typed client/server boundaries. Tailwind and small reusable components keep the UI consistent without introducing a dashboard template. Express is a separate service so Gemini, SMTP, and database credentials never enter the browser bundle. PostgreSQL stores reports and leads separately. The trade-off is two deployments and a static pricing catalogue that must be checked and redeployed when prices change.

The frontend calls the backend through `NEXT_PUBLIC_API_BASE_URL`. Provider credentials and database access remain in the backend environment. The backend enables CORS for `FRONTEND_ORIGIN`.

## System diagram

```mermaid
flowchart TD
    U[Visitor] --> FE[Next.js frontend]
    FE -->|GET pricing| API[Express API]
    FE -->|Manual workloads| API
    FE -->|Description| INTAKE[Gemini intake route]
    INTAKE --> RATE[IP rate limit and daily budget reserve]
    RATE --> GEMINI[Gemini API]
    GEMINI --> ZOD[Zod result validation]
    ZOD --> REVIEW[Editable workload list]
    FE -->|POST reports| CALC[Deterministic cost engine]
    REVIEW --> CALC
    CALC --> DB[(Neon PostgreSQL via Prisma)]
    FE -->|GET report UUID| API
    API --> DB
    FE -->|POST lead with report UUID| LEADS[Lead service]
    LEADS --> DB
    LEADS --> PDF[PDFKit in-memory PDF]
    PDF --> SMTP[Nodemailer and Gmail SMTP]
    SMTP --> MAIL[Recipient inbox]
```

## Workload and report flow

1. The frontend loads the pricing catalog from `GET /api/v1/pricing` and lets the visitor add one or more workload lines manually.
2. The optional **Plan with Cost Pilot AI** action sends a plain-English description to `POST /api/v1/intake`. The server checks the configured model, applies the rate limit and daily budget reservation, and sends the request to Gemini.
3. Gemini returns workload lines and inferred-field markers using a compact response schema. The backend validates the full response with Zod, including enums, value ranges, and workload-count limits. The UI appends returned workloads to the existing list so the visitor can edit or remove them.
4. `POST /api/v1/reports` validates the workload request, recalculates costs on the server, stores a public report UUID and a calculation snapshot, then returns the ID.
5. The frontend loads `GET /api/v1/reports/:id` and renders the saved calculation. The public response does not include lead details.
6. When a visitor submits an email on a saved report, `POST /api/v1/leads` stores the lead separately. If Gmail SMTP is configured, the backend creates a PDF from the saved snapshot and emails it with the online report link.

`GET /` returns basic service status, `GET /health` returns a health response, and `GET /api/v1` lists the API endpoints.

## Cost calculation order

The cost engine runs without an LLM and applies levers sequentially so savings do not overlap:

1. **Baseline:** calculate the current model's token cost from monthly request and token inputs.
2. **Model selection:** find catalog models permitted by the quality requirement and calculate the recommended model cost.
3. **Prompt caching:** apply the cacheable input share only when a cached-input rate exists for the model.
4. **Batch processing:** apply eligible batch rates to the non-cached input share and eligible output share only when the catalog contains batch prices.
5. **Traffic routing:** for classification/extraction and summarization workloads with a non-frontier requirement, route 30% of traffic to the lowest-cost economy option.
6. **Committed capacity:** apply the configured 0–20% illustrative discount to remaining spend. The default 20% is an assignment assumption, not a provider quote.

The provider catalog is static in `src/modules/pricing/catalog.ts`. Each entry contains a source URL and check date. Model availability, rates, cache rules, and batch terms should be rechecked before launch or when providers change their offers.

## Data and privacy

Prisma stores three entities in Neon:

- `Report`: public UUID, calculation JSON snapshot, and creation time.
- `Lead`: email and optional company/role/spend fields, related to a report when supplied.
- `DailyLlmBudget`: UTC-day reservation balance and recorded Gemini spend.

Lead details are kept separate from the public report snapshot. Anyone with a report UUID can view the calculation, so report links should be treated as shareable public links. PDF generation uses the saved report snapshot and does not write temporary report files to disk.

## Deployment and configuration

The frontend Vercel project sets `NEXT_PUBLIC_API_BASE_URL` to the deployed backend's `/api/v1` URL. The backend Vercel project sets `DATABASE_URL`, `FRONTEND_ORIGIN`, `REPORT_BASE_URL`, optional Gemini variables, and Gmail SMTP variables. `src/app.ts` both exports the Express app by name for the local server and default for Vercel's Express function detection. `src/server.ts` starts the local listener.

The Express process has in-memory IP rate limiters. This is suitable for the current single-service MVP but is not shared across concurrent or separate instances. The frontend and backend should be redeployed after changing their corresponding Vercel environment variables.

## Scaling toward 10,000 reports per day

The current implementation is an MVP and has not been load-tested at this volume. First move IP limits and daily Gemini budget reservations from process memory to a shared transactional store, add database indexes and connection pooling, and load-test report reads/writes. Cache the versioned pricing catalogue at the edge, keep report reads stateless, and move PDF/email work to a durable queue with retries and idempotency. Add request tracing, latency and error dashboards, database saturation alerts, and explicit provider spend alarms. Keep intake bounded by request size, per-IP limits, a hard daily reservation cap, and a timeout; do not put the deterministic calculation behind Gemini. Validate capacity with staged load tests before claiming the target is supported.

## Operational boundaries and next steps

- Manual workload entry works if Gemini is unavailable or disabled. Extraction failures return an error and the UI keeps the manual workflow available.
- The Gemini route uses bounded description and output sizes and a daily budget reservation. The calculator never calls Gemini.
- Gmail delivery depends on valid SMTP credentials and an available Gmail account. The report form distinguishes missing SMTP configuration from send failure.
- Automated tests cover calculation and API validation, but the real Gemini request, Gmail delivery, PDF attachment in an inbox, and full browser flows are not all covered by CI.
- The selected DeepSeek and Groq catalogues each contain two distinct public-priced model choices. No third model is priced or recommended for either provider; Groq contact-sales Llama entries are excluded.
- Before release, redeploy the latest backend changes and smoke-test `/`, `/health`, `/api/v1`, intake, report creation/read, and report email delivery.
- For higher traffic, move rate limits to a shared store, add durable email delivery, and monitor database saturation, provider latency, and Gemini spend.
