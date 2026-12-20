# Cost Pilot Backend

TypeScript and Express API for Cost Pilot. It validates requests with Zod, calculates estimates from the local pricing catalog, stores reports and leads in PostgreSQL through Prisma, extracts workloads with Gemini, and emails downloadable report PDFs through Gmail SMTP.

## Requirements

- Node.js 20.19 or later and npm
- PostgreSQL; Neon is supported
- Gemini API key for AI workload extraction (optional; manual workload entry still works)
- Gmail SMTP credentials for report emails (optional; use a Google app password)

## Configuration

Copy `.env.example` to `.env` and set the values for your environment. Keep `.env` out of source control.

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string, including Neon SSL parameters when required |
| `FRONTEND_ORIGIN` | Exact frontend origin allowed by CORS, for example `http://localhost:3000` |
| `REPORT_BASE_URL` | Frontend origin used to build report links in email |
| `PORT` | Local Express port; defaults to `4000` |
| `GEMINI_API_KEY` | Gemini API key; leave empty to disable AI intake |
| `GEMINI_MODEL` | Priced Gemini model used for extraction; defaults to `gemini-3.1-flash-lite` |
| `GEMINI_DAILY_BUDGET_USD` | Maximum daily Gemini reservation budget; maximum is `$5` |
| `GEMINI_MAX_CALL_RESERVE_USD` | Amount reserved for each extraction call; defaults to `$0.10` |
| `MAX_INTAKE_CHARS` | Maximum description size; defaults to 4,000 characters |
| `EMAIL_HOST` / `EMAIL_PORT` | SMTP host and port; Gmail defaults are `smtp.gmail.com` and `465` |
| `EMAIL_USER` | Gmail account used to authenticate with SMTP |
| `EMAIL_PASSWORD` | Google app password; do not use the account password |
| `EMAIL_FROM` | Sender address; defaults to `EMAIL_USER` |

## Local setup

```sh
npm install
cp .env.example .env
npm run db:generate
npx prisma db push
npm run dev
```

The API listens on `http://localhost:4000`. The frontend should use `http://localhost:4000/api/v1` as its API base URL. Set `FRONTEND_ORIGIN` and `REPORT_BASE_URL` to match the frontend origin.

## Deployment on Vercel

Deploy this folder as the backend project root. Vercel detects the Express app in `src/app.ts`, which has a default export for serverless requests. Add the production environment variables in Vercel Project Settings and redeploy. Set `FRONTEND_ORIGIN` and `REPORT_BASE_URL` to the deployed frontend URL. Do not set `PORT` unless your deployment requires it.

## Routes

`GET /` returns a basic service status. `GET /health` returns `{ "status": "ok" }`. `GET /api/v1` lists the API routes.

All successful API responses use `{ "data": ... }`. Errors use `{ "error": { "code", "message", "details?" } }`.

| Method | Path | Description |
| --- | --- | --- |
| `POST` | `/api/v1/intake` | Convert a plain-English description into one or more editable workloads |
| `GET` | `/api/v1/pricing` | Return the pricing catalog; optional filter: `?provider=openai` |
| `POST` | `/api/v1/calculate` | Calculate workload costs and optimization estimates without saving a report |
| `POST` | `/api/v1/reports` | Calculate and save a report; returns its public UUID |
| `GET` | `/api/v1/reports/:id` | Return a public report snapshot without lead details |
| `POST` | `/api/v1/leads` | Save a lead and email the linked report PDF when SMTP is configured |

### Intake request

```json
{
  "description": "We process 500000 support chats each month, with 800 input tokens and 250 output tokens per request."
}
```

Gemini is called only on the server. The API validates its response against the workload schema. Each call reserves the configured amount from the UTC daily budget.

### Calculate or save a report

`POST /api/v1/calculate` and `POST /api/v1/reports` accept the same request shape:

```json
{
  "workloads": [
    {
      "provider": "google",
      "modelId": "gemini-3.1-flash-lite",
      "monthlyRequests": 500000,
      "inputTokensPerRequest": 800,
      "outputTokensPerRequest": 250,
      "taskType": "chat",
      "qualityRequirement": "good_enough",
      "cacheableInputSharePercent": 0,
      "batchEligibleSharePercent": 0
    }
  ],
  "committedCapacityDiscountPercent": 20
}
```

Allowed providers are `openai`, `anthropic`, `google`, `mistral`, `deepseek`, and `groq`. Task types are `chat`, `classification_extraction`, `summarization`, `code_generation`, `rag_qa`, and `agentic`. Quality requirements are `must_stay_frontier`, `good_enough`, and `cheapest_that_works`.

### Email a report

```json
{
  "email": "reader@example.com",
  "reportPublicId": "<report UUID>"
}
```

The lead is stored separately from public report data. When Gmail SMTP is configured, Nodemailer sends `cost-pilot-report.pdf` as an attachment and includes a link to the online report. The response includes `emailSent`; if delivery fails, `emailError` is either `EMAIL_NOT_CONFIGURED` or `EMAIL_SEND_FAILED`.

## Pricing and estimate assumptions

Prices are in `src/modules/pricing/catalog.ts` and include source URLs and check dates. The catalog is static and should be reviewed before launch when provider pricing changes. The calculator models cache and batch traffic as disjoint shares, applies routing only to eligible tasks, and uses a maximum 20% committed-capacity discount as an estimate rather than a provider quote.

## Scripts

- `npm run dev` — start the local watch server
- `npm run build` — generate Prisma Client and compile TypeScript
- `npm start` — start the compiled server
- `npm run typecheck` — typecheck without emitting files
- `npm test` — run unit and API tests
- `npm run db:generate` — generate Prisma Client
- `npm run db:migrate` / `npm run db:deploy` — use Prisma Migrate after migrations have been created
- `npm run db:studio` — open Prisma Studio
