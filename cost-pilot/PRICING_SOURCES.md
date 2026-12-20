# Pricing Sources

**Currency:** USD  
**Unit:** USD per 1 million tokens unless stated otherwise.  
**Checked:** 2026-12-20
**Important:** Provider prices and model availability change frequently. The live price catalogue in code must store a source URL, checked date, model ID, price unit, and effective notes for every entry. Re-check all prices immediately before submission. Do not infer a price for a model whose official page says "contact sales".

## OpenAI

- Official pricing: https://developers.openai.com/api/docs/pricing — checked 2026-12-20.
- The official page lists per-model input, output, cached-input, and service-tier pricing. Capture the exact model ID and selected standard tier from the page when populating the catalogue.
- Example current entries shown on the official page include GPT-6.3 Astra ($8 input / $40 output / $0.40 cached input), GPT-6.2 Sol ($2 / $10 / $0.10), and GPT-6 Luna ($0.10 / $0.50 / $0.01), per 1M tokens. Confirm the selected model variant, context-length band, and service tier before coding.
- Batch/Flex rates and prompt-cache write pricing are model-specific; do not substitute a generic discount.

## Anthropic

- Official pricing: https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-20.
- Prompt caching details: https://platform.claude.com/docs/en/build-with-claude/prompt-caching — checked 2026-12-20.
- Official prompt-caching documentation lists model-specific base input/output prices and cache writes/reads. Example listed: Claude Sonnet 5.5 at $2 input / $10 output, $2.50 5-minute cache write, $4 1-hour cache write, and $0.10 cache read per 1M tokens. Confirm exact model and cache duration in the provider docs.
- Anthropic batch pricing and eligibility must be taken from the official pricing documentation before enabling the batch lever.

## Google Gemini

- Official pricing: https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-20.
- Google Cloud Model Garden pricing reference: https://cloud.google.com/model-garden/pricing — checked 2026-12-20.
- Pricing is model-, modality-, region-, and context-length-dependent. The official pricing page currently shows multiple Gemini 3.x and 3.1 variants; do not mix preview and generally available model IDs.
- The current catalogue uses Gemini 4 Carbon ($4/$20 standard, $0.20 implicit cached input), Gemini 3.8 Flash ($0.75/$3.75 through 2026-12-31, then $1.50/$7.50 from 2027-01-01), and Gemini 3.1 Flash-Lite ($0.25/$1.50). Prices are per 1M text tokens; Gemini 3.8 Flash batch prices are $0.375/$1.875 through 2026-12-31 and $0.75/$3.75 from 2027-01-01. Google lists Gemini 4 Carbon as implicit-cache only. Recheck dated introductory rates before the 2027 price change.

## Mistral

- Official pricing: https://docs.mistral.ai/inference/pricing — checked 2026-12-20.
- The official page lists standard and batch prices and cached input where supported.
- Current catalogue entries: Mistral Large 4 (`mistral-large-4`, $0.70/$2.10, cached input $0.07), Mistral Small 4 (`mistral-small-2603`, $0.15/$0.60), and Ministral 3 3B (`ministral-3b-2512`, $0.10/$0.10), per 1M tokens. Mistral documents the Small 4 API IDs as `mistral-small-2603` and `mistral-small-latest`; use the dated production ID in the catalogue. The listed batch rates are 50% of standard where the model supports batch.
- Do not assume every Mistral model supports caching.

## DeepSeek

- Official pricing: https://api-docs.deepseek.com/quick_start/pricing/ — checked 2026-12-20.
- The official table distinguishes cache-hit and cache-miss input prices, peak/off-peak rates, and output rates.
- Example shown for DeepSeek V4.1 Flash: cache-miss input $0.15/1M off-peak and $0.30/1M peak; cache-hit input $0.003/1M off-peak and $0.006/1M peak; output $0.60/1M off-peak and $1.20/1M peak. The app must declare which time band it assumes or calculate a weighted rate.
- DeepSeek V4 Pro is a separate model and has separate rates. Do not treat cache-hit price as the cache-write price.

## Hosted open-weight model: Groq

- Official model catalogue and price reference: https://console.groq.com/docs/models — checked 2026-12-20.
- Groq lists two priced production open-weight models: `openai/gpt-oss-120b` at $0.33 input / $0.71 output and `openai/gpt-oss-20b` at $0.17 / $0.36 per 1M tokens. Their cached-input rates are $0.17 and $0.09 respectively. Other listed production Llama models are marked contact-sales and are excluded from the calculator because they have no public token prices. These two models do not provide three distinct tiers. GPT-OSS 120B is labeled `mid` in the app as a provisional cross-provider quality judgment, not because it lacks the provider's “flagship open-weight” description.
- Confirm model IDs and prices again on submission day. Do not assign a price to a contact-sales model.

## Catalogue policy

Each price record in code should include:

```ts
type PriceRecord = {
  provider: string;
  modelId: string;
  inputUsdPerMillion: number;
  outputUsdPerMillion: number;
  cachedInputUsdPerMillion?: number;
  cacheWriteUsdPerMillion?: number;
  batchInputUsdPerMillion?: number;
  batchOutputUsdPerMillion?: number;
  currency: "USD";
  checkedAt: string; // YYYY-MM-DD
  sourceUrl: string;
  notes?: string;
};
```

Use provider-specific fields and pricing rules where the provider has special peak/off-peak, context-length, cache duration, modality, or batch conditions. Never silently apply a generic cache or batch multiplier to all providers.
