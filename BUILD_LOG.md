# Build Log

## Day 1  -  2026-12-16
**Hours worked:** 0  
**Shipped today:** No development work completed.  
**Learned:** I needed to balance my academic responsibilities with the assignment timeline.  
**Stuck on:** University classwork and other academic responsibilities.  
**Tomorrow:** Review the assignment requirements and plan the project structure.

## Day 2  -  2026-12-17
**Hours worked:** 0  
**Shipped today:** No development work completed.  
**Learned:** Managing time is important when working with a fixed project deadline.  
**Stuck on:** Academic commitments prevented me from starting development.  
**Tomorrow:** Finalize the technology stack and development plan.

## Day 3  -  2026-12-18
**Hours worked:** 0  
**Shipped today:** No development work completed.  
**Learned:** I needed to prioritize the assignment and organize the implementation tasks before starting.  
**Stuck on:** Delayed project start due to classwork.  
**Tomorrow:** Begin implementing the Cost Pilot application.

## Day 4  -  2026-12-19
**Hours worked:** 4  
**Shipped today:**
- Set up the Cost Pilot project structure using Next.js and TypeScript.
- Organized reusable components for the application layout and landing page.
- Implemented the landing page sections, including Hero, How It Works, Features, FAQ, and CTA.
- Created the calculator and report page structures.
- Integrated the planned UI component structure using Tailwind CSS and shadcn/ui.

**Commit:** build Cost Pilot landing page and app structure

**Learned:** How to organize a Next.js App Router project using reusable components and separate route structures.

**Stuck on:** Starting development later than planned means I need to manage the remaining tasks carefully.

**Tomorrow:** Continue implementing and testing the core cost calculation and optimization functionality.

## Day 5 - 2026-12-20
**Hours worked:** 7

**Shipped today:**
- Connected the Next.js frontend to the Express API for pricing, Gemini intake, report creation, report loading, and lead capture.
- Added multi-workload editing. AI-extracted workloads append to existing entries, with reset and planner controls.
- Connected report and lead persistence to Neon PostgreSQL through Prisma.
- Added Gmail SMTP report delivery with a downloadable PDF attachment and share link.
- Simplified the Gemini response schema after provider schema-state errors; verified a real intake request returned HTTP 200 with extracted request and token counts.
- Added a Vercel-compatible default Express export plus root status and API route-index responses.
- Updated frontend and backend README files with deployed URLs, configuration, endpoints, and deployment steps.
- Verified frontend lint, TypeScript, and production build; verified backend build and 13 tests.

**Learned:** Gemini structured-output schemas need to stay compact; the backend validates the full response shape after generation.

**Deployment status:** The backend was redeployed. The owner later confirmed the root status and `/api/v1` index responses in production.



## Day 6 - 2026-12-21

**Hours worked:** 4

**Shipped today:**
- Reconciled the Gemini prompt documentation with the implemented response schema, enum values, defaults, and Zod validation.
- Rechecked provider pricing sources and corrected the Mistral Small 4 API model ID in the local catalogue to `mistral-small-2603`.
- Documented that DeepSeek and Groq each have only two selected public-priced API models; no third-tier model or price was invented. Groq's Llama 3.1 8B and Llama 3.3 70B entries are marked contact-sales and excluded.
- Ran backend tests (13 passed), backend typecheck and build, and frontend lint, TypeScript check, and production build.
- Confirmed live HTTP 200 responses from the deployed frontend, backend root, `/health`, and `/api/v1`.
- After pushing commit `243f6cc`, confirmed the deployed pricing catalogue serves `mistral-small-2603`; a non-persistent live calculation using that model returned HTTP 200.
- Reconciled the submission documentation and local Groq catalogue against the official model pages; re-ran the backend suite (13 tests) and production build after restoring only the two public-priced GPT-OSS entries.
- Rechecked the selected model IDs and prices against official OpenAI, Anthropic, Google, Mistral, DeepSeek, and Groq documentation; aligned catalogue check dates and the submission pricing notes.

**Research status:** Three role-only customer conversations (10, 12, and 13 minutes) are now documented in `CUSTOMER_CONVERSATIONS.md`. The records contain participant-provided estimates and quotes; they are not audited billing data.
