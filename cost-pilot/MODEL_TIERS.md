# Model Quality Tiers

## Purpose and limits

These tiers are **initial routing hypotheses**, not claims that models are interchangeable. A model's quality depends on task, prompt, context length, language, tool use, latency constraints, and evaluation set. Before production routing, run representative prompts and measure task success, structured-output validity, latency, and human review outcomes.

The assignment calls for a provider comparison that includes flagship, mid-tier, and economy choices, including hosted open-weight models. The current official catalogues do not provide three currently priced API model families for every provider. The app includes every verified priced family available in the selected catalogues; it does not invent prices or duplicate a model to fill a tier.

## Provisional catalogue

| Provider | Frontier / flagship candidate | Mid-tier candidate | Small / economy candidate |
|---|---|---|---|
| OpenAI | GPT-6.3 Astra | GPT-6.2 Sol | GPT-6 Luna |
| Anthropic | Claude Opus 5.5 | Claude Sonnet 5.5 | Claude Haiku 5.5 |
| Google | Gemini 4 Carbon | Gemini 3.8 Flash | Gemini 3.1 Flash-Lite |
| Mistral | Mistral Large 4 | Mistral Small 4 | Ministral 3 3B |
| DeepSeek | DeepSeek V4 Pro | — | DeepSeek V4.1 Flash |
| Groq-hosted open-weight | — | GPT-OSS 120B | GPT-OSS 20B |

**Coverage limitation:** DeepSeek currently lists two priced API model families. Groq currently lists two priced production open-weight models; other production entries shown as contact-sales have no public token price. These providers therefore do not have three distinct price-backed tiers in this app. Keep these gaps visible in the submitted comparison and do not fabricate rates. Mistral Large 4 is also an open-weight model hosted by Mistral; Groq is the separately hosted open-weight provider represented in this catalogue.

## Task-specific tier policy

| Task type | Frontier tier | Mid tier | Economy tier | Judgment / guardrail |
|---|---|---|---|---|
| Classification / extraction | Frontier models only for nuanced, high-risk labels | General-purpose mid-tier | Small/fast model | Usually the strongest downgrade candidate; require schema-validity and label-agreement checks. |
| Summarisation | Long-context/reasoning model for complex synthesis | General-purpose model | Small model for short, low-stakes summaries | Check factual coverage, citation retention, and long-document behaviour. |
| Chat | Frontier for complex reasoning or high-stakes support | Balanced model | Small model for FAQ and intent routing | Split by complexity; never route safety-critical cases solely on price. |
| Code generation | Strong coding/reasoning model | Mid-tier coding-capable model | Economy model for boilerplate and simple edits | Use tests, compilation, and task completion as evaluation metrics. |
| RAG / Q&A | Frontier for multi-hop evidence synthesis | Mid-tier model | Small model for direct retrieval answers | Retrieval quality and citation faithfulness matter as much as model tier. |
| Agentic / multi-step | Frontier with reliable tool use | Mid-tier only after workflow evaluation | Small model for bounded subtasks | Tool-call reliability, recovery, and total workflow cost must be measured. |

## Evidence and sources

Use the following public sources to support placement. A source is evidence, not a universal quality guarantee. Record the specific date, model version, task benchmark, and score when making a claim.

- Artificial Analysis Intelligence Index and methodology: https://artificialanalysis.ai/ — broad intelligence and capability comparisons; choose the relevant benchmark rather than citing an index generically.
- Artificial Analysis Intelligence Index v5.1 announcement: https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5-1 — checked 2026-12-19.
- LMSYS Chatbot Arena: https://lmarena.ai/ — human preference comparisons; useful as one signal, not a task-specific guarantee.
- SWE-bench Verified: https://www.swebench.com/ — software engineering task evidence; useful for code-generation placement.
- LiveBench: https://livebench.ai/ — contamination-resistant benchmark categories; inspect task-specific results.
- OpenAI model documentation: https://developers.openai.com/api/docs/models
- Anthropic model overview: https://platform.claude.com/docs/en/about-claude/models/overview
- Gemini models: https://ai.google.dev/gemini-api/docs/models
- Mistral models: https://docs.mistral.ai/getting-started/models/
- DeepSeek API documentation: https://api-docs.deepseek.com/
- Groq supported models: https://console.groq.com/docs/models

## How the engine uses tiers

- `must stay frontier`: only models explicitly marked frontier for that task are eligible.
- `good enough is fine`: mid-tier and frontier models are eligible; select the cheapest eligible model with verified pricing.
- `cheapest that works`: economy, mid-tier, and frontier are eligible, but recommendations must carry a validation caveat.
- Never recommend a model if its context window is below the workload's estimated input size.
- Exclude models without verified current pricing from savings calculations.
- Mark any manually assigned tier as judgment and explain why.
