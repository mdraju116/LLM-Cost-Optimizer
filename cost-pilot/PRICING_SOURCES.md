# Pricing Sources

**Currency:** USD  
**Unit:** USD per 1 million tokens unless stated otherwise.  
**Checked:** 2026-12-19  
**Important:** Provider prices and model availability change frequently. The live price catalogue in code must store a source URL, checked date, model ID, price unit, and effective notes for every entry. Re-check all prices immediately before submission. Do not infer a price for a model whose official page says "contact sales".

## OpenAI

- Official pricing: https://developers.openai.com/api/docs/pricing — checked 2026-12-19.
- The official page lists per-model input, output, cached-input, and service-tier pricing. Capture the exact model ID and selected standard tier from the page when populating the catalogue.
- Example current entries shown on the official page include GPT-6.3 Astra ($8 input / $40 output / $0.40 cached input), GPT-6.2 Sol ($2 / $10 / $0.10), and GPT-6 Luna ($0.10 / $0.50 / $0.01), per 1M tokens. Confirm the selected model variant, context-length band, and service tier before coding.
- Batch/Flex rates and prompt-cache write pricing are model-specific; do not substitute a generic discount.

## Anthropic

- Official pricing: https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-19.
- Prompt caching details: https://platform.claude.com/docs/en/build-with-claude/prompt-caching — checked 2026-12-19.
- Official prompt-caching documentation lists model-specific base input/output prices and cache writes/reads. Example listed: Claude Sonnet 5.5 at $2 input / $10 output, $2.50 5-minute cache write, $4 1-hour cache write, and $0.10 cache read per 1M tokens. Confirm exact model and cache duration in the provider docs.
- Anthropic batch pricing and eligibility must be taken from the official pricing documentation before enabling the batch lever.

## Google Gemini

- Official pricing: https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-19.
- Google Cloud Model Garden pricing reference: https://cloud.google.com/model-garden/pricing — checked 2026-12-19.
- Pricing is model-, modality-, region-, and context-length-dependent. The official pricing page currently shows multiple Gemini 3.x and 3.1 variants; do not mix preview and generally available model IDs.
- Example shown in the Google Cloud pricing table: Gemini 3.1 Pro Preview at $2 input / $12 output per 1M tokens for prompts up to 200K, with cached input $0.20. Check the correct API product and region before using this entry.
- Confirm batch discounts and context thresholds from the same official source.

## Mistral

- Official pricing: https://docs.mistral.ai/inference/pricing — checked 2026-12-19.
- The official page lists standard and batch prices and cached input where supported.
- Example entries shown: Mistral Large 4 ($0.70 input / $2.10 output; cached input $0.07), Mistral Small 4 ($0.15 / $0.60), and Ministral 3 3B ($0.10 / $0.10), per 1M tokens. Verify model availability and the selected endpoint before using them.
- Do not assume every Mistral model supports caching.

## DeepSeek

- Official pricing: https://api-docs.deepseek.com/quick_start/pricing/ — checked 2026-12-19.
- The official table distinguishes cache-hit and cache-miss input prices, peak/off-peak rates, and output rates.
- Example shown for DeepSeek V4.1 Flash: cache-miss input $0.15/1M off-peak and $0.30/1M peak; cache-hit input $0.003/1M off-peak and $0.006/1M peak; output $0.60/1M off-peak and $1.20/1M peak. The app must declare which time band it assumes or calculate a weighted rate.
- DeepSeek V4 Pro is a separate model and has separate rates. Do not treat cache-hit price as the cache-write price.

## Hosted open-weight model: Groq

- Official model catalogue and price reference: https://console.groq.com/docs/models — checked 2026-12-19.
- The official model page currently lists GPT-OSS 120B at $0.33 input / $0.71 output per 1M tokens and labels some Llama models as enterprise/contact-sales. Use a currently priced production open-weight model rather than inventing a Llama price.
- Confirm the exact production model ID and price immediately before submission. Do not assign a price to a contact-sales model.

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
