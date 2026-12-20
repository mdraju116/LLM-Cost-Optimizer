# Cost Pilot

Cost Pilot helps teams analyze LLM workloads, compare estimated costs across providers, and save a shareable report with model recommendations and explicit assumptions.

## Live deployment

- **Frontend:** [https://costpilot-meterline.vercel.app/](https://costpilot-meterline.vercel.app/)
- **Backend API index:** [https://cost-pilot-backend.vercel.app/api/v1](https://cost-pilot-backend.vercel.app/api/v1)
- **Sample report:** [https://costpilot-meterline.vercel.app/report/demo](https://costpilot-meterline.vercel.app/report/demo)

## Features

- Add and edit multiple workloads with provider, model, request volume, token counts, task type, quality target, caching, and batch shares.
- Use **Plan with Cost Pilot AI** to extract one or more workloads from a description. Extracted workloads are appended to the current list and can be edited before calculation.
- Compare live backend calculations using the dated model pricing catalog.
- Save and share reports with recommendations, savings breakdowns, and assumptions.
- Email a downloadable PDF report and a link to the saved report.

## Local development

The frontend and backend run separately. Start the backend first, following the setup instructions in the backend README. Then configure the frontend API URL and start Next.js:

```text
# .env.local
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api/v1
```

```sh
npm install
npm run dev
```

Open `http://localhost:3000`. The frontend needs only `NEXT_PUBLIC_API_BASE_URL`; database, Gemini, and Gmail credentials belong in the backend environment. Never put secrets in a `NEXT_PUBLIC_` variable.

## Frontend environment

| Variable | Local value | Production value |
| --- | --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | `http://localhost:4000/api/v1` | `https://cost-pilot-backend.vercel.app/api/v1` |

Set the production value in the frontend Vercel project and redeploy, because Next.js embeds this public API URL during the build. In the backend Vercel project, set `FRONTEND_ORIGIN` and `REPORT_BASE_URL` to `https://costpilot-meterline.vercel.app`.

## Checks

```sh
npm run lint
npm run build
```

The production build also runs TypeScript validation. This project does not define separate `typecheck` or `test` scripts.

## Notes

- AI extraction is an editable starting point. Review inferred workload details before saving a report.
- Estimates depend on the supplied workload inputs and the backend pricing catalog; they are not provider quotes.
- Report data is public to anyone with its share link. Lead email details are stored separately and are not included in public report data.
