# Landing Page Copy

Copy reference for the deployed Cost Pilot frontend. Keep product claims aligned with the implementation and the backend pricing catalog.

## Hero

**Headline:**

Stop Overpaying for LLM Usage

**Subheadline:** Map your workloads, compare model costs, and uncover realistic savings from smarter routing, caching, and batch pricing.

**Primary CTA:** Analyze spend

**Supporting CTA:** See how it works

**Trust notes:** Free estimate. No login required. Review every assumption.

## How it works

1. **Add your workloads.** Enter provider, model, monthly requests, token counts, task type, quality needs, and cache or batch shares. Add multiple workloads manually or use Plan with Cost Pilot AI.
2. **Review the details.** AI-extracted workloads are added to the existing list. Edit any field, remove a workload, or reset the form before continuing.
3. **Compare costs.** See baseline and optimized estimates, model recommendations, savings by lever, pricing sources, and assumptions.
4. **Save and share.** Save a public report link. Email yourself a downloadable PDF and the link.

## Product features

- **Model choice:** Compare the selected model with alternatives that meet the workload's quality requirement.
- **Routing:** Explore a routing split for eligible classification and summarization tasks.
- **Prompt caching:** Estimate savings on repeated input context when the selected model has a listed cached-input price.
- **Batch processing:** Estimate savings for traffic that can wait when batch prices are listed.
- **Capacity scenarios:** See the configured committed-capacity estimate, clearly labeled as an assumption rather than a provider quote.
- **AI intake:** Describe one or more workloads in plain English. Gemini returns structured fields that are validated by the backend; review the result before calculating.
- **Shareable reports:** View saved calculations publicly without exposing lead email or company fields.
- **PDF email:** Send the saved report as an email attachment with an online report link.

## Social proof

**Social proof block:** No customer logos, testimonials, usage counts, or outcome claims are currently available. This is intentionally labelled as unavailable; add proof only when supported by customer permission and evidence. Do not imply the research conversations are endorsements.

## FAQ

### Do I need to connect a provider account?

No. Enter workload details manually or describe them with the optional AI planner. Cost Pilot does not import provider billing or usage records.

### How accurate is the estimate?

It is an estimate based on the workload details you provide and the dated prices in the catalog. Actual cost may differ because of provider pricing changes, retries, tool calls, system overhead, cache behavior, and other usage details.

### Will the cheapest model always work?

No. A lower price does not prove equivalent quality. Recommendations follow the task and quality requirement you select. Test candidate models against representative prompts before changing production routing.

### Does AI intake send my description to a model?

Yes. When you choose Plan with Cost Pilot AI, the backend sends your description to the configured Gemini model to extract workload details. The backend validates the result. Manual entry does not call Gemini.

### Is my report stored?

When you calculate and save a report, its workload and calculation data are stored in PostgreSQL. If you submit an email address, the lead record is stored separately. The public report does not include the lead's email or company details.

### What arrives by email?

When Gmail SMTP is configured, Cost Pilot emails the saved report as a PDF attachment and includes a link to view it online. If it does not appear in the inbox, check the spam folder.

## Results CTA

**Primary action:** Email this report.  
**Secondary action:** Copy the share link.  
**Utility action:** Print or save as PDF from the report page.

