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

| Provider | Frontier / flagship | Mid-tier | Smallest / economy |
|---|---|---|---|
| OpenAI | GPT-6.3 Astra* | GPT-6.2 Sol* | GPT-6 Luna* |
| Anthropic | Claude Opus 5.5* | Claude Sonnet 5.5* | Claude Haiku 5.5* |
| Google | Gemini 4 Carbon* | Gemini 3.8 Flash* | Gemini 3.1 Flash-Lite* |
| Mistral | Mistral Large 4* | Mistral Small 4* | Ministral 3 3B* |
| DeepSeek | DeepSeek V4 Pro | DeepSeek V4.1 Flash | **No third distinct priced model** |
| Groq-hosted open-weight | GPT-OSS 120B | Llama 3.3 70B | Llama 3.1 8B |

\* Existing project catalogue entries retained from the previous draft. Verify each model identifier against its provider's current official model catalogue and pricing page before including it in the cost engine.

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

### Groq catalogue correction

The current Groq production catalogue lists more than two publicly priced text-generation models. The following three provide distinct model sizes and public API prices:

| Tier | Model ID | Parameters | Input / 1M tokens | Output / 1M tokens |
|---|---|---:|---:|---:|
| Frontier / flagship | `openai/gpt-oss-120b` | 120B | $0.15 | $0.60 |
| Mid-tier | `llama-3.3-70b-versatile` | 70B | $0.59 | $0.79 |
| Smallest / economy | `llama-3.1-8b-instant` | 8B | $0.05 | $0.08 |

These are provisional tier placements based on model scale and published provider documentation, not a claim that parameter count alone proves quality. Validate the placements against task-specific benchmarks before production routing.

Groq also publishes a price for `openai/gpt-oss-20b` ($0.075 input and $0.30 output per million tokens). It can be retained as an additional economy candidate rather than replacing the smallest 8B model.

Groq source:
https://console.groq.com/docs/models

## Task-specific tier policy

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
- Mid-tier: Llama 3.3 70B, a larger general-purpose model than Llama 3.1 8B.
- Economy: Llama 3.1 8B, the smallest of the selected general-purpose text models.
- GPT-OSS 20B is an additional candidate that can be evaluated for workloads where its capabilities and price are preferable.

These assignments are initial hypotheses. The final eligible model depends on the workload's task type and quality requirement.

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
- Never recommend a model if its context window is below the workload's estimated input size.
- Exclude models without verified current pricing from savings calculations.
- Do not treat a preview or retired model as production-ready without clearly identifying its status.
- A model may be excluded for a particular task even if it has a published price.
- Mark manually assigned tiers as judgment and explain the evidence used.
- A provider with fewer than three distinct priced models must show the missing tier instead of inventing a replacement.

## Verification record

**Last checked:** 2026-12-21

- DeepSeek: two distinct model families found in its official model list and pricing page.
- Groq: three selected production text-generation models with public input/output prices found in its official supported-model catalogue.
- Other provider rows: retained from the previous project draft; their exact identifiers and current prices must be rechecked before submission.