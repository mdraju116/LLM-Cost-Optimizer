# Model Quality Tiers

## Purpose and limits

These tiers are **initial routing hypotheses**, not claims that models are interchangeable.

A model's quality depends on task type, prompt, context length, language, tool use, latency constraints, and evaluation set. Before production routing, run representative prompts and measure:

- Task success and factual accuracy.
- Structured-output validity.
- Latency and reliability.
- Tool-call success for agentic workloads.
- Human review outcomes.

The assignment requires flagship, mid-tier, and smallest model choices within each provider. Every model included in cost calculations must have a distinct model identifier and publicly verifiable API pricing. Do not duplicate aliases, count reasoning modes as separate models, or invent prices to fill a tier.

## Provisional provider catalogue

| Provider | Frontier / flagship | Mid-tier | Smallest / economy | Placement evidence |
|---|---|---|---|---|
| OpenAI | GPT-6.3 Astra (`gpt-6.3-astra`) | GPT-6.2 Sol (`gpt-6.2-sol`) | GPT-6 Luna (`gpt-6-luna`) | [Official model catalogue](https://developers.openai.com/api/docs/models) and [Artificial Analysis](https://artificialanalysis.ai/); tier ordering is our provisional judgment. |
| Anthropic | Claude Opus 5.5 (`claude-opus-5-5`) | Claude Sonnet 5.5 (`claude-sonnet-5-5`) | Claude Haiku 5.5 (`claude-haiku-5-5`) | [Official model selection guide](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model) and [Artificial Analysis](https://artificialanalysis.ai/); tier ordering is our provisional judgment. |
| Google | Gemini 4 Carbon (`gemini-4-carbon`) | Gemini 3.8 Flash (`gemini-3.8-flash`) | Gemini 3.1 Flash-Lite (`gemini-3.1-flash-lite`) | [Official Gemini model catalogue](https://ai.google.dev/gemini-api/docs/models) and [Artificial Analysis](https://artificialanalysis.ai/); tier ordering is our provisional judgment. |
| Mistral | Mistral Large 4 (`mistral-large-4`) | Mistral Small 4 (`mistral-small-2603`) | Ministral 3 3B (`ministral-3b-2512`) | [Official Mistral model catalogue](https://docs.mistral.ai/models) and [Artificial Analysis](https://artificialanalysis.ai/); tier ordering is our provisional judgment. |
| DeepSeek | DeepSeek V4 Pro (`deepseek-v4-pro`) | **No distinct mid-tier** | DeepSeek V4.1 Flash (`deepseek-flash`) | [Official API model list](https://api-docs.deepseek.com/api/list-models/) and [Artificial Analysis](https://artificialanalysis.ai/); only two distinct public-priced choices are included. |
| Groq-hosted open-weight | GPT-OSS 120B (`openai/gpt-oss-120b`) | **No distinct mid-tier** | GPT-OSS 20B (`openai/gpt-oss-20b`) | [Groq model catalogue](https://console.groq.com/docs/models), [GPT-OSS 120B](https://console.groq.com/docs/model/openai/gpt-oss-120b), [GPT-OSS 20B](https://console.groq.com/docs/model/openai/gpt-oss-20b), and [Artificial Analysis](https://artificialanalysis.ai/); placement is provisional. |

### DeepSeek coverage limitation

The official DeepSeek API model list currently documents two distinct model families:

- `deepseek-v4-pro` — DeepSeek V4 Pro.
- `deepseek-flash` — currently served by DeepSeek V4.1 Flash 1214.

The older `deepseek-v4-flash` and `deepseek-v4-flash-vision-exp` identifiers are retired aliases served by the current Flash model. They are not separate model choices.

The official pricing page also lists only these two model families. Therefore, this catalogue cannot honestly provide three distinct, publicly priced DeepSeek API models as of the verification date.

**Implementation decision:** Keep both verified DeepSeek models in the catalogue. Mark the third tier unavailable. Do not duplicate Flash under another identifier, treat thinking modes as separate models, or assign an invented price. This remains a documented gap against the assignment's three-model requirement.

Sources:
- DeepSeek model list: https://api-docs.deepseek.com/api/list-models/
- DeepSeek pricing: https://api-docs.deepseek.com/quick_start/pricing/

### Groq coverage limitation

The current Groq production catalogue marks Llama 3.1 8B and Llama 3.3 70B as contact-sales models. They do not have public token prices in the catalogue evidence checked here, so they are excluded from cost calculations. Two selected production models have public API prices:

| Provisional placement | Model ID | Input / 1M tokens | Cached input / 1M tokens | Output / 1M tokens |
|---|---|---:|---:|---:|
| Frontier / larger candidate | `openai/gpt-oss-120b` | $0.33 | $0.17 | $0.71 |
| Economy / smaller candidate | `openai/gpt-oss-20b` | $0.17 | $0.09 | $0.36 |

These tier placements are provisional cross-provider quality judgments, not universal quality guarantees. Validate them against task-specific benchmarks before production routing.

The third distinct, price-backed Groq tier is unavailable under this catalogue evidence. Do not assign a price to the contact-sales Llama models or duplicate a GPT-OSS model to fill it.

Groq source:
https://console.groq.com/docs/models

## Task-specific evaluation policy

The recommendations below are evaluation guidance, not behavior fully enforced by the current calculator. The engine uses the catalogue's manually assigned tier labels to filter model candidates. It does not evaluate benchmark quality or check a model's context window against the workload.

| Task type | Frontier tier | Mid tier | Economy tier | Judgment / guardrail |
|---|---|---|---|---|
| Classification / extraction | Frontier models for nuanced or high-risk labels | General-purpose mid-tier | Small or specialized model | Require schema validity and label-agreement checks. Specialized moderation models must not be treated as general-purpose replacements. |
| Summarisation | Strong reasoning or long-context model for complex synthesis | General-purpose model | Small model for short, low-stakes summaries | Check factual coverage, citation retention, and long-document behaviour. |
| Chat | Frontier for complex reasoning or high-stakes support | Balanced general-purpose model | Small model for FAQs and intent routing | Split by complexity; do not route safety-critical cases solely on price. |
| Code generation | Strong coding and reasoning model | Mid-tier coding-capable model | Economy model for boilerplate and simple edits | Use tests, compilation, and task completion as evaluation metrics. |
| RAG / Q&A | Frontier for multi-hop evidence synthesis | Mid-tier model | Small model for direct retrieval answers | Retrieval quality and citation faithfulness matter as much as model tier. |
| Agentic / multi-step | Frontier with reliable tool use | Mid-tier after workflow evaluation | Small model for bounded subtasks | Measure tool-call reliability, recovery, and total workflow cost. |

### Provider-specific placement notes

**DeepSeek**

- Frontier: DeepSeek V4 Pro.
- Mid/economy candidate: DeepSeek V4.1 Flash.
- Third tier: unavailable in the currently verified direct API catalogue.
- Do not claim three tiers or recommend a nonexistent third model.

**Groq**

- Frontier: GPT-OSS 120B, based on its larger model scale and provider-described reasoning, tool-use, and coding capabilities.
- Economy candidate: GPT-OSS 20B, a smaller, lower-priced model.
- Mid-tier: unavailable among the selected public-priced Groq models.
- Llama 3.1 8B and Llama 3.3 70B are contact-sales entries and are excluded from priced recommendations.

These assignments are initial hypotheses. The final eligible model depends on the workload's task type and quality requirement. The catalogue currently stores one manually assigned tier per model rather than task-specific tiers, and no local benchmark suite has been run across all model/task pairs. The linked provider pages and leaderboard are evidence to consult, not documented per-task benchmark results. Consequently, this document does not yet fully meet the assignment's evidence requirement for every task-specific placement; do not treat a tier label as a validated quality guarantee.

## Evidence and sources

Use the following sources to support tier placement. A source is evidence, not a universal quality guarantee. Record the exact model version, benchmark date, task category, and score when making a performance claim.

### Benchmarks and leaderboards

- Artificial Analysis: https://artificialanalysis.ai/
- Artificial Analysis Intelligence Index methodology: https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5-1
- LMSYS Chatbot Arena: https://lmarena.ai/
- SWE-bench: https://www.swebench.com/
- LiveBench: https://livebench.ai/

### Official provider documentation

- OpenAI models: https://developers.openai.com/api/docs/models
- Anthropic models: https://platform.claude.com/docs/en/about-claude/models/overview
- Gemini models: https://ai.google.dev/gemini-api/docs/models
- Mistral models: https://docs.mistral.ai/getting-started/models/
- DeepSeek model list: https://api-docs.deepseek.com/api/list-models/
- DeepSeek pricing: https://api-docs.deepseek.com/quick_start/pricing/
- Groq supported models: https://console.groq.com/docs/models

## How the engine uses tiers

- `must stay frontier`: only models explicitly marked frontier for that task are eligible.
- `good enough is fine`: mid-tier and frontier models are eligible; select the cheapest eligible model with verified pricing.
- `cheapest that works`: economy, mid-tier, and frontier models are eligible, but recommendations must carry a validation caveat.
- Exclude models without verified current pricing from savings calculations.
- Do not treat a preview or retired model as production-ready without clearly identifying its status.
- Apart from the existing routing rule for classification/extraction and summarization, task type does not filter alternative model candidates in the current implementation.
- Mark manually assigned tiers as judgment and explain the evidence used.
- A provider with fewer than three distinct priced models must show the missing tier instead of inventing a replacement.

## Verification record

**Last checked:** 2026-12-21

- DeepSeek: two distinct model families found in its official model list and pricing page.
- Groq: two selected production models with public input/output prices; the third price-backed tier is unavailable.
- Other provider model IDs and prices were cross-checked against the official sources listed in `PRICING_SOURCES.md` on this date; tier placements remain provisional until validated against workload-specific evaluations.
