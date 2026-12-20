<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## Frontend conventions

- Keep routes in `src/app`: the landing page is `page.tsx`, calculator is `calculator/page.tsx`, and reports use `report/[id]/page.tsx`.
- Keep the shared navbar and footer in `src/app/layout.tsx` so they appear on every route. Route pages should not render duplicate copies.
- Organize reusable UI in `src/components`: shared shell components in `layout/`, landing page sections in `home/`, and shadcn components in `ui/`.
- Put shared utilities in `src/lib`, reusable hooks in `src/hooks`, and shared TypeScript types in `src/types`.
- When a shadcn component is needed, install it with `npx shadcn@latest add <component>`.

## Cost Pilot integration

- This directory is the Next.js frontend. The Express API is maintained in the sibling `cost-pilot-backend` project and deployed separately.
- Route all browser API calls through `src/lib/api.ts`. Keep the API base URL configurable through `NEXT_PUBLIC_API_BASE_URL`; local development defaults to `http://localhost:4000/api/v1`. The deployed frontend uses `https://cost-pilot-backend.vercel.app/api/v1`.
- The API returns successful payloads in a `{ data: ... }` envelope. Use the shared `apiRequest` helper so response parsing and user-facing network errors stay consistent.
- Live calculator flows use backend pricing (`GET /pricing`), AI workload extraction (`POST /intake`), and report creation (`POST /reports`). A saved report is loaded by its ID through `GET /reports/:id`; lead delivery uses `POST /leads`.
- Keep the sample report visibly identified as illustrative. Do not present demo values as live provider prices or production recommendations.
- AI intake results must be appended to the existing workload list and remain editable. Preserve existing workloads, the Reset action, and the workload count limit when changing the planner.
- Public report pages should display saved calculation data without exposing the recipient's private lead or email information.
- Keep active navigation state based on the current route, and preserve keyboard access, labels, focus states, and responsive layouts when changing controls.

## Verification

- Available package scripts are `npm run dev`, `npm run build`, `npm run start`, and `npm run lint`.
- There is no frontend test script. For type checking, run `npx tsc --noEmit` from this project root.
- For changes that affect routes, rendering, API integration, or production behavior, run `npm run lint`, `npx tsc --noEmit`, and `npm run build` when the environment permits.
