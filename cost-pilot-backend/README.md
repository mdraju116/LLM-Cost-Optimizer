# Cost Pilot Backend

TypeScript/Express API for the Cost Pilot LLM cost optimizer. The backend exposes /api/v1 routes, validates input with Zod, calculates estimates deterministically, and persists reports and leads with Prisma and PostgreSQL.

## Requirements

- Node.js 20.19+ and npm
- PostgreSQL (Neon is recommended)
- Gemini API key for plain-English intake (optional; manual input still works)
- Gmail SMTP credentials (optional; use a Google app password for `EMAIL_PASSWORD`)

## Local setup

1. Run npm install.
2. Copy .env.example to .env.
3. Set DATABASE_URL in .env.
4. Run npm run db:generate.
5. Run npm run db:migrate.
6. Run npm run dev.

The API listens on http://localhost:4000. Set FRONTEND_ORIGIN to the frontend origin for CORS. Never commit .env; only .env.example belongs in Git.

## Endpoints

Prefix: /api/v1

- POST /intake — body { "description": "..." }; returns validated workload lines plus inferred-field markers. Gemini is server-side, text is limited to 4,000 characters, and each call reserves a conservative $0.10 from the configurable UTC daily budget (maximum $5). Failures return an error suitable for manual fallback.
- GET /pricing — returns the verified static catalog with provider, model, rates, source URL, check date, and notes. Optional provider filter: ?provider=openai.
- POST /calculate — body { "workloads": [...], "committedCapacityDiscountPercent": 20 }; returns per-line alternatives, baseline and optimized totals, and sequential lever savings.
- POST /reports — accepts the same validated workload object as /calculate, recomputes results on the server, stores a safe report snapshot, and returns its UUID public ID.
- GET /reports/:id — returns the public report snapshot only. Lead fields are stored separately and never included.
- POST /leads — body { "email": "...", "reportPublicId": "...", "companyName": "...", "role": "...", "monthlySpendBand": "..." }; stores the lead and emails a downloadable PDF plus report link through Gmail SMTP when EMAIL_USER and EMAIL_PASSWORD are configured. EMAIL_FROM defaults to EMAIL_USER.

Success responses use { "data": ... }; errors use { "error": { "code", "message", "details?" } }. Intake and lead routes have in-process IP rate limits; use a shared store before running multiple API instances.

## Calculation assumptions

The engine uses official list prices recorded in src/modules/pricing/catalog.ts (checked 2026-12-20). Re-check volatile model availability and pricing before launch. DeepSeek uses conservative peak prices and currently lists two priced model families; Groq lists two priced production open-weight models. No missing third model is fabricated. Cache write/setup costs are excluded where cache lifetime/reuse data is not part of input. Cacheable prefixes are applied before batch discounts so shares do not overlap. For classification/extraction and summarization, eligible non-frontier workloads route 30% to the cheapest economy model. A 20% committed-capacity discount is an assignment assumption, not a provider quote.

## Scripts

- npm run dev — development server
- npm run build — Prisma generation plus TypeScript build
- npm run typecheck — TypeScript validation
- npm test — unit and API tests
- npm run db:migrate / npm run db:deploy — Prisma migrations
