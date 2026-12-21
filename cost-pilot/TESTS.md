# Tests and Verification

## Automated backend tests

The automated Vitest suite is in `../cost-pilot-backend/tests/`. The frontend has no separate test script or automated browser-test suite.

| File | Coverage |
| --- | --- |
| `tests/calculator.test.ts` | Token-cost calculation, unknown model rejection, multiple workload totals, frontier-only recommendations, and models without batch prices |
| `tests/optimization.test.ts` | Non-overlapping savings, task-based routing, committed-capacity discount order, and disjoint caching/batch arithmetic |
| `tests/api.test.ts` | Pricing catalog response, invalid calculator input, invalid intake input before Gemini is called, and JSON 404 handling |

**Verified locally on 2026-12-21:** 3 files passed, 13 tests passed; backend build passed. Frontend lint, TypeScript check, and production build passed after the homepage copy and CTA updates.

**Assignment coverage gap:** The PDF asks for at least eight tests, including at least two tests that validate LLM output. The suite exceeds the total count but currently has no direct tests for valid and invalid Gemini output; its intake API test rejects a too-short request before Gemini is called. Add the two output-validation tests before claiming full rubric compliance.

From the backend directory:

```sh
npm test
npm run typecheck
npm run build
```

From the frontend directory:

```sh
npm run lint
npx tsc --noEmit
npm run build
```

## Live integration checks performed

- Historical smoke checks: Neon report create/read/delete, a real Gemini intake request returning HTTP 200, and local PDF MIME generation with an `application/pdf` attachment named `cost-pilot-report.pdf`.
- User-confirmed product flow: the app reported that the report PDF and share link were emailed successfully. The recipient has not yet confirmed opening the attachment in this checklist.
- Verified live HTTP 200 responses on 2026-12-20 from the frontend root, backend root, `/health`, and `/api/v1`.
- On 2026-12-20, the deployed pricing endpoint returned 16 models and the official Mistral Small 4 ID `mistral-small-2603`.
- Posted a non-persistent live calculation using `mistral-small-2603`; the API accepted the model and returned a baseline estimate of `$0.045` for 1,000 requests at 100 input / 50 output tokens.
- Verified the compiled Express app has a callable default export for Vercel.

These live checks are manual smoke checks, not repeatable automated tests. No API test sends email or calls Gemini; the automated intake test rejects invalid input before making a provider request.

## Remaining release checks

- The local source changes have not been deployed. Redeploy the frontend and backend, then check the public homepage, pricing catalogue, and calculator against these files.
- The deployed Mistral model was verified with `/api/v1/calculate`; a saved report using the model has not been created during that check to avoid leaving a temporary public report in production.
- Ask the recipient to confirm that the delivered PDF opens and contains the saved report. Email success was reported, but attachment contents have not been confirmed from the inbox.
- Perform a browser-level pass on mobile and desktop for manual entry, AI append behavior, reset, report creation/loading, and email feedback. These flows do not yet have automated end-to-end tests.
- Check the assignment's commit-date requirement against Git history: commits are present on 2026-12-19, 2026-12-20, and 2026-12-21. Do not invent missing commit dates.
