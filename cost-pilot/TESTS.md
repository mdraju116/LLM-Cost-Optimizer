# Tests and Verification

## Automated backend tests

The automated Vitest suite is in `../cost-pilot-backend/tests/`. The frontend has no separate test script or automated browser-test suite.

| File | Coverage |
| --- | --- |
| `tests/calculator.test.ts` | Token-cost calculation, unknown model rejection, multiple workload totals, frontier-only recommendations, and models without batch prices |
| `tests/optimization.test.ts` | Non-overlapping savings, task-based routing, committed-capacity discount order, and disjoint caching/batch shares |
| `tests/api.test.ts` | Pricing catalog response, invalid calculator input, invalid intake input before Gemini is called, and JSON 404 handling |

**Verified locally on 2026-12-20:** 3 files passed, 13 tests passed; backend typecheck and build passed.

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
- Verified the deployed pricing endpoint returns 16 models. It still reports the old Mistral Small 4 ID `mistral-small-4`; the local catalogue has since been corrected to the official ID `mistral-small-2603` and needs redeployment.
- Verified the compiled Express app has a callable default export for Vercel.

These live checks are manual smoke checks, not repeatable automated tests. No API test sends email or calls Gemini; the automated intake test rejects invalid input before making a provider request.

## Remaining release checks

- Redeploy the backend with the corrected Mistral Small 4 model ID, then confirm the live pricing endpoint and calculate a report using that model.
- Ask the recipient to confirm that the delivered PDF opens and contains the saved report; the user has confirmed successful email delivery, but attachment contents have not been confirmed from the inbox.
- Perform a browser-level pass on mobile and desktop for AI append behavior, reset, report creation, and report email feedback. These flows do not yet have automated end-to-end tests.
- Complete and document the assignment's three real 10–15 minute conversations with people who pay for LLM APIs. `CUSTOMER_CONVERSATIONS.md` is still a blank template; do not fabricate entries.
