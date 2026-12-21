# Cost Pilot

Cost Pilot is a free LLM workload cost estimator for engineers and founders who need to understand production model spend. It compares deterministic cost scenarios using workload inputs and a dated provider pricing catalogue. Optional Gemini intake turns a plain-English description into editable workload rows without calculating costs, and users can save a report and request an emailed PDF and share link.

## Live application

- Frontend: <https://costpilot-meterline.vercel.app/>
- Backend API: <https://cost-pilot-backend.vercel.app/api/v1>
- Clearly labelled illustrative report: <https://costpilot-meterline.vercel.app/report/demo>

## Screenshots and demo

### Landing page

![Cost Pilot landing page](cost-pilot/public/screenshots/homepage.png)

### Workload calculator

![Cost Pilot workload calculator](cost-pilot/public/screenshots/calculator.png)

### Cost report

![Cost Pilot cost report](cost-pilot/public/screenshots/report.png)

### Demo video

[Watch the Cost Pilot demo](https://drive.google.com/file/d/115BecCVeOq82gDXBlauKZdSr0HMurzvn/view?usp=sharing)

## What is included

- Multiple editable workload lines with request volume, token counts, task, quality requirement, caching share, and batch share.
- Optional AI intake whose validated results append to existing workloads and remain editable.
- Backend-calculated reports using the dated pricing catalogue, with assumptions and savings levers.
- Public report links that omit lead contact details, plus optional email delivery of a PDF report.
- PostgreSQL persistence, API validation, intake rate limiting, and a daily Gemini spend reservation cap documented in the backend project.

## Quick start

The frontend and API are separate projects. Start PostgreSQL and configure the backend first, using [`cost-pilot-backend/README.md`](cost-pilot-backend/README.md). Then configure and run the frontend:

```sh
cd cost-pilot
npm ci
npm run dev
```

Create `.env.local` with:

```dotenv
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api/v1
```

Open <http://localhost:3000>. The frontend variable is public and must never contain a secret. Backend database, Gemini, and SMTP variables belong only in the backend environment; see the backend README for the complete list and defaults.

## Deploy

Deploy `cost-pilot` and `cost-pilot-backend` as separate projects. Set the frontend build variable `NEXT_PUBLIC_API_BASE_URL` to `https://cost-pilot-backend.vercel.app/api/v1`. Set backend `FRONTEND_ORIGIN` and `REPORT_BASE_URL` to `https://costpilot-meterline.vercel.app`, and configure the database and optional Gemini and SMTP credentials there. Redeploy each project after changing its build-time or runtime environment values. The live URLs above must be smoke-checked after the final deployment.

## Decisions

1. **Next.js, React, and TypeScript:** use the existing typed App Router stack for route structure and reusable UI; keep the separately deployed Express API so provider credentials stay server-side.
2. **Deterministic cost engine:** keep cost and savings arithmetic in backend code so identical inputs and catalogue data produce explainable results; use Gemini only for intake.
3. **Editable AI intake:** append inferred workloads and mark inferred fields so users can correct them before calculation; preserve manual entry if Gemini is unavailable.
4. **Static, dated pricing catalogue:** store official source links and check dates in code for reproducibility; accept that prices need manual rechecking and redeployment.
5. **Public UUID reports with separate leads:** make results shareable without requiring login while keeping email and company details out of the public report; users must treat report links as public.

## Checks

```sh
cd cost-pilot
npm run lint
npx tsc --noEmit
npm run build
```

Backend tests, type-checking, and build commands are documented in `cost-pilot-backend/README.md` and `TESTS.md`. No frontend test script is defined.

## Limitations

Provider prices and availability can change. Estimates omit usage details such as retries and tool calls. Quality tiers are provisional and need task-specific evaluation. DeepSeek and Groq currently have only two selected public-priced model choices in the documented catalogue, so each is short of the assignment's three-model-per-provider requirement. The illustrative sample report uses synthetic assumptions, not provider quotes or customer outcomes.

