# LLM Cost Optimizer

> **Working title:** TokenTuner (rename after checking domain and trademark availability).

TokenTuner helps engineering teams estimate what their LLM workloads cost and identify defensible ways to reduce that spend. It is designed for founders, developers, and engineering leads who want a transparent estimate before changing production model routing.

**Live app:** [ADD DEPLOYED URL]  
**Public report example:** [ADD PUBLIC REPORT URL]  
**Demo video:** [ADD VIDEO URL]

## Screenshots

Add at least three real screenshots before submission:

1. `docs/screenshots/workload-input.png` — manual workload form and plain-English intake.
2. `docs/screenshots/results-overview.png` — headline savings and per-line recommendations.
3. `docs/screenshots/shareable-report.png` — public report view with private fields removed.

Do not use mock screenshots as evidence of a deployed feature.

## Features

- Multiple workload lines with provider, model, volume, token counts, task, quality requirement, cacheable-prefix share, and batch-eligible share.
- Plain-English workload extraction with schema validation and manual fallback.
- Deterministic cost calculations and explicit assumptions.
- Model downgrade, prompt caching, batch, routing, and committed-capacity scenarios.
- Editable extraction review before calculation.
- Email lead capture and private report storage.
- Public, privacy-filtered report links and social preview metadata.

## Quick start

> Update these commands and variables to match the implementation you actually ship.

```bash
git clone [YOUR_REPOSITORY_URL]
cd [YOUR_PROJECT_DIRECTORY]
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

### Environment variables

| Variable | Required | Purpose |
|---|---:|---|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `LLM_API_KEY` | Optional | Server-side key for plain-English extraction |
| `LLM_MODEL` | Optional | Extraction model identifier |
| `RESEND_API_KEY` | For email | Transactional email provider key |
| `EMAIL_FROM` | For email | Verified sender address |
| `NEXT_PUBLIC_APP_URL` | Yes | Canonical deployed URL |
| `RATE_LIMIT_*` | Yes in production | Rate-limit configuration |
| `DAILY_LLM_BUDGET_USD` | Yes in production | Hard daily extraction spend cap |

Never expose secret variables with a `NEXT_PUBLIC_` prefix. Keep `.env.local` out of Git.

## Run checks

```bash
npm run lint
npm run type-check
npm test
npm run build
```

Use the scripts actually defined in `package.json`; document any differences here.

## Deploy

1. Push the repository to GitHub.
2. Import it into Vercel (or another supported host).
3. Provision PostgreSQL and configure production environment variables.
4. Configure the transactional email sender and verify its domain.
5. Deploy, run a production smoke test, and verify public report metadata.
6. Add the final deployed URL and screenshots above.

## Decisions

1. **Deterministic cost engine:** token arithmetic and savings are ordinary code, not LLM output, so the same inputs produce the same result and calculations can be tested.
2. **Review before calculation:** AI-extracted values are marked as inferred and editable; uncertain guesses never silently become billing assumptions.
3. **Manual fallback:** users can complete the workflow when the extraction provider is unavailable or disabled.
4. **Privacy-separated report data:** email and company details are stored privately and excluded from public report payloads and Open Graph metadata.
5. **Conservative recommendations:** a lower price is not proof of equivalent quality. Recommendations are tiered by task and quality requirement, with sources and explicit uncertainty.

## Known limitations

- Quality tiers are heuristic evidence-based groupings, not guarantees of equivalent output.
- Token counts supplied by users are estimates unless imported from provider usage records.
- Provider pricing, model availability, caching rules, and batch discounts change; the displayed source-check date must be visible.
- Replace this section with limitations discovered during implementation and user testing.
