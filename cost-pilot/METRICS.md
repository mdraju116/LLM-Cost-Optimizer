# Product Metrics

## North Star metric

**Monthly qualified optimisation opportunities identified (MQOOI):** the number of completed reports in a calendar month that meet a defined qualification threshold, such as verified workload volume and an estimated savings opportunity above the threshold agreed with Meterline's commercial team.

This metric is more useful than daily active users because most teams only revisit their LLM spend periodically. A visitor who completes a high-quality report and identifies a credible opportunity is more valuable than repeated casual visits. The threshold must be explicit and should not reward inflated or unsupported savings estimates.

## Three input metrics

1. **Qualified report completion rate:** completed reports divided by visitors who start workload entry. This indicates whether the intake is understandable and useful.
2. **Evidence completeness rate:** share of completed reports with confirmed request volume, token counts, model ID, task type, and a current price source. This indicates whether recommendations can be trusted.
3. **Qualified next-step rate:** share of qualified reports that voluntarily save the report, request a price alert, or book a Meterline conversation. Track each action separately to avoid combining different levels of intent.

## What to instrument first

**Implementation status:** The events below are a measurement plan. They are not currently instrumented in the frontend or backend, so no live product metrics or conversion results are claimed.

- Acquisition source and landing-page campaign.
- Workload form start, line added/removed, and form completion.
- AI extraction attempted/succeeded/failed, schema-validation failure, inferred-field count, and manual fallback.
- Report generated, report saved, public link opened, and share action.
- Baseline spend, optimised estimate, savings band, and confidence/evidence completeness.
- Lead CTA shown, clicked, call booked, and downstream customer conversion (where the commercial system can lawfully provide it).
- Extraction latency, token usage, estimated LLM cost, rate-limit blocks, daily budget blocks, and provider errors.

Avoid logging raw prompts or email addresses in general analytics. Use pseudonymous IDs and a documented retention policy.

## Direction-change threshold

After at least 200 qualified visitors or 50 completed reports, whichever takes longer, investigate if fewer than 25% of starters complete a report or if fewer than 20% of completed reports contain enough confirmed data for a defensible recommendation. If users consistently distrust model-tier assumptions, prioritise transparent benchmark evidence and user-defined constraints over adding more model catalogue entries.

If most completed reports show less than $50/month in realistic savings, revisit the target segment and acquisition channels rather than manufacturing larger savings. If high-savings users repeatedly decline a Meterline call, test whether the committed-capacity offer actually fits their procurement needs.
