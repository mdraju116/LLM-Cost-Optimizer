# Architecture

## Proposed stack

- **Frontend:** Next.js App Router, React, TypeScript, Tailwind CSS.
- **Backend:** Next.js Route Handlers / server actions for the small MVP API surface.
- **Database:** PostgreSQL (Neon or Supabase) with a typed query layer.
- **Validation:** Zod schemas shared by server and client where appropriate.
- **LLM extraction:** one server-side provider adapter returning schema-constrained JSON.
- **Email:** Resend transactional email.
- **Hosting:** Vercel; GitHub Actions for CI.

This stack keeps the product in one TypeScript repository, supports server-only secrets and dynamic report metadata, and avoids operating a separate API service for an MVP. If implementation differs, update this document rather than claiming an unbuilt design.

## System diagram

```mermaid
flowchart TD
    U[Visitor] --> W[Next.js workload UI]
    W -->|Manual input| V[Zod validation]
    W -->|Plain-English description| API[Server extraction endpoint]
    API --> RL[IP rate limit + daily budget guard]
    RL --> LLM[LLM provider]
    LLM --> V
    V -->|Validated fields + inferred flags| REVIEW[User review and edit]
    REVIEW --> ENGINE[Deterministic cost engine]
    ENGINE --> RESULTS[Results and lever breakdown]
    RESULTS --> SAVE[Save report request]
    SAVE --> DB[(PostgreSQL)]
    SAVE --> EMAIL[Transactional email]
    RESULTS --> PUBLIC[Public report route]
    PUBLIC --> DB
    PUBLIC --> OG[Dynamic Open Graph image]
```

## Data flow: plain English to report

1. The visitor enters a workload description. The browser enforces a maximum character count for usability; the server independently enforces it for security.
2. The server checks IP rate limits and the daily LLM spend budget before calling the provider.
3. The extraction prompt asks for structured workload lines and an explicit list of inferred fields. It must not calculate prices, savings, or model recommendations.
4. The server parses the response and validates it against the Zod schema. Invalid JSON, missing fields, unsupported enum values, timeout, or provider errors produce a clear fallback response.
5. The visitor reviews and edits extracted values. The UI marks inferred values and does not run calculations until the user confirms.
6. The deterministic engine looks up a versioned price catalogue and task-specific model tier catalogue.
7. The engine applies levers in a fixed order and prevents savings from overlapping.
8. The results are shown immediately. On save, private lead fields and the report are persisted separately or access-controlled.
9. The public report endpoint returns only approved fields. Email and company name must never be serialized into public JSON, metadata, or OG image inputs.

## Cost-engine order and non-overlap

1. **Baseline:** calculate current model list-price cost.
2. **Model downgrade:** select the recommended replacement model and recalculate the full workload at that model's rates. This becomes the new scenario baseline.
3. **Caching:** apply only to eligible repeated-prefix input tokens on the selected model, using that model/provider's actual cache-write and cache-read rules. Do not also claim caching savings on the model that was replaced.
4. **Batch:** apply only to the remaining batch-eligible traffic and only where the provider publishes an applicable batch price/discount. Model the cache and batch interaction using the provider's documented combined rates; if unavailable, do not stack the discounts.
5. **Routing:** apply to a declared share of eligible easy requests. Split traffic between the small model and the retained model, then recalculate both portions. Do not apply the downgrade saving again to traffic already routed.
6. **Committed capacity:** show a separate illustrative 20% discount on eligible remaining list-price spend, clearly labelled as an assignment assumption and not a public Meterline offer.

The implementation should use mutually exclusive traffic buckets or explicit sequential recalculation, not add independent percentages together.

## Why this stack

Next.js and TypeScript fit the existing React ecosystem and allow UI, server endpoints, report routes, and dynamic social metadata in one project. PostgreSQL is appropriate for relational report/lead data and constraints. Zod provides runtime validation at the trust boundary. A server-side LLM adapter keeps keys out of the browser. Resend handles transactional report links without building email infrastructure.

## Bounded LLM cost and latency

- LLM used only for extraction; calculations never call an LLM.
- Maximum request body and description length enforced server-side.
- Per-IP rate limit and abuse controls on extraction and lead endpoints.
- Hard daily key-spend ceiling below or equal to the assignment's $5/day maximum; stop calls before the cap, fail closed, and show manual-entry fallback.
- Short timeout, bounded output tokens, one extraction attempt by default, no automatic retry loop.
- Use a low-cost model appropriate for structured extraction; log token usage and estimated cost without logging sensitive raw workload text unnecessarily.
- Validate provider response and reject malformed output.
- Keep a manual form available if the LLM is disabled, unavailable, or over budget.

## Data and privacy

Suggested entities: `reports`, `leads`, `price_snapshots`, and optionally `report_events`. Public report identifiers should be unguessable. Public queries must select an allowlist of fields rather than returning database rows wholesale. Store consent timestamp and email purpose. Define retention and deletion behaviour before launch.

## Scaling to 10,000 reports/day

- Move report generation and email delivery to a durable queue.
- Add database indexes on public report ID, creation time, and lead/report relationship.
- Cache immutable price/model catalogue versions.
- Use connection pooling and database read replicas if measurements justify them.
- Generate OG images asynchronously and cache them at the CDN.
- Apply global and per-IP rate limits, bot detection, request quotas, and provider spend alarms.
- Add observability for latency, extraction failures, cost per successful extraction, report-save failures, and database saturation.
- Load-test before scaling infrastructure; 10,000 reports/day averages about 0.12 reports/second, but peak traffic and burst behaviour determine capacity.
