# Pricing Sources

**Currency:** USD  
**Unit:** USD per 1 million tokens unless stated otherwise.  
**Document updated:** 2026-12-21  
**Other provider pricing last checked:** 2026-12-21
**DeepSeek and Groq rechecked:** 2026-12-21

> Provider prices and model availability change frequently. The live price catalogue in code must store a source URL, checked date, model ID, price unit, and effective notes for every entry. Re-check all prices immediately before submission. Do not infer a price for a model whose official page says "contact sales".

## OpenAI

- **Official pricing:** https://developers.openai.com/api/docs/pricing
- **Last checked:** 2026-12-21.
- The official page lists per-model input, output, cached-input, and service-tier pricing.
- Capture the exact model ID and selected standard tier from the page when populating the catalogue.
- Example entries in the existing project catalogue:
  - GPT-6.3 Astra: $8 input / $40 output / $0.40 cached input.
  - GPT-6.2 Sol: $2 input / $10 output / $0.10 cached input.
  - GPT-6 Luna: $0.10 input / $0.50 output / $0.01 cached input.
- Prices are per 1M tokens.
- Confirm the selected model variant, context-length band, and service tier before coding.
- Batch/Flex rates and prompt-cache write pricing are model-specific. Do not substitute a generic discount.

## Anthropic

- **Official pricing:** https://platform.claude.com/docs/en/about-claude/pricing
- **Prompt caching:** https://platform.claude.com/docs/en/build-with-claude/prompt-caching
- **Last checked:** 2026-12-21.
- Official prompt-caching documentation lists model-specific base input/output prices and cache writes/reads.
- Example existing catalogue entry:
  - Claude Sonnet 5.5: $2 input / $10 output.
  - 5-minute cache write: $2.50.
  - 1-hour cache write: $4.
  - Cache read: $0.10.
- Prices are per 1M tokens.
- Confirm the exact model and cache duration in provider documentation.
- Anthropic batch pricing and eligibility must be taken from official pricing documentation before enabling the batch lever.

## Google Gemini

- **Official pricing:** https://ai.google.dev/gemini-api/docs/pricing
- **Google Cloud Model Garden pricing:** https://cloud.google.com/model-garden/pricing
- **Last checked:** 2026-12-21.
- Pricing is model-, modality-, region-, and context-length-dependent.
- The official pricing page lists multiple Gemini 3.x and 3.1 variants. Do not mix preview and generally available model IDs.

### Existing project catalogue entries

| Model | Standard input | Standard output | Cached input |
|---|---:|---:|---:|
| Gemini 4 Carbon | $4.00 | $20.00 | $0.20 |
| Gemini 3.8 Flash | $0.75 until 2026-12-31; $1.50 from 2027-01-01 | $3.75 until 2026-12-31; $7.50 from 2027-01-01 | Verify official support |
| Gemini 3.1 Flash-Lite | $0.25 | $1.50 | Verify official support |

Prices are per 1M text tokens.

Additional notes:

- Gemini 3.8 Flash batch prices are $0.375 input / $1.875 output through 2026-12-31, then $0.75 / $3.75 from 2027-01-01.
- Google lists Gemini 4 Carbon as implicit-cache only.
- Recheck dated introductory rates before the 2027 price change.
- Do not assume cache or batch support for every model.

## Mistral

- **Official pricing:** https://docs.mistral.ai/inference/pricing
- **Last checked:** 2026-12-21.
- The official page lists standard and batch prices and cached input where supported.

### Existing project catalogue entries

| Model | API model ID | Input | Output | Cached input |
|---|---|---:|---:|---:|
| Mistral Large 4 | `mistral-large-4` | $0.70 | $2.10 | $0.07 |
| Mistral Small 4 | `mistral-small-2603` | $0.15 | $0.60 | Not listed |
| Ministral 3 3B | `ministral-3b-2512` | $0.10 | $0.10 | Not listed |

Prices are per 1M tokens.

Additional notes:

- Mistral documents the Small 4 API IDs as `mistral-small-2603` and `mistral-small-latest`. Use the dated production ID in the catalogue.
- Listed batch rates are 50% of standard where the model supports batch.
- Do not assume every Mistral model supports caching.

## DeepSeek

- **Official pricing:** https://api-docs.deepseek.com/quick_start/pricing/
- **Official model list:** https://api-docs.deepseek.com/api/list-models/
- **Official update history:** https://api-docs.deepseek.com/updates/
- **Rechecked:** 2026-12-21.

The official API currently exposes two distinct model IDs with public pricing:

1. `deepseek-v4-pro`
2. `deepseek-flash`

The current Flash model version is DeepSeek V4.1 Flash 1214. Use `deepseek-flash` as the API model ID.

The legacy IDs `deepseek-v4-flash` and `deepseek-v4-flash-vision-exp` are retired aliases. They route to the current Flash model and are not separate model choices.

### DeepSeek V4.1 Flash

API model ID: `deepseek-flash`  
Currently served version: DeepSeek-V4.1-Flash-1214

| Price type | Off-peak | Peak |
|---|---:|---:|
| Cache-miss input / 1M tokens | $0.15 | $0.30 |
| Cache-hit input / 1M tokens | $0.003 | $0.006 |
| Output / 1M tokens | $0.60 | $1.20 |

### DeepSeek V4 Pro

API model ID: `deepseek-v4-pro`

| Price type | Off-peak | Peak |
|---|---:|---:|
| Cache-miss input / 1M tokens | $0.66 | $1.32 |
| Cache-hit input / 1M tokens | $0.022 | $0.044 |
| Output / 1M tokens | $1.98 | $3.96 |

### DeepSeek pricing rules

- Off-peak rates are half of peak rates.
- Peak hours are 01:00–04:00 and 06:00–10:00 UTC, Monday through Friday, excluding Chinese public holidays.
- All other times are off-peak.
- The calculator must declare which time band it assumes or calculate a weighted rate from workload timing.
- Cache-hit input prices are not cache-write prices.
- Do not count thinking modes as separate models.
- Do not count retired aliases as distinct models.

**Tier coverage limitation:** DeepSeek currently provides two distinct publicly priced API model IDs in the official catalogue. The provider therefore cannot fill three distinct price-backed model tiers. Keep the third tier unavailable rather than inventing another model or price.

## Hosted open-weight model: Groq

- **Official model catalogue:** https://console.groq.com/docs/models
- **GPT-OSS 120B details:** https://console.groq.com/docs/model/openai/gpt-oss-120b
- **GPT-OSS 20B details:** https://console.groq.com/docs/model/openai/gpt-oss-20b
- **Rechecked:** 2026-12-21.

The official Groq production catalogue identifies Llama 3.1 8B and Llama 3.3 70B as contact-sales models. They do not have public token prices in the production catalogue and must be excluded from the cost calculator.

The two selected publicly priced production open-weight models are:

### GPT-OSS 120B

- API model ID: `openai/gpt-oss-120b`
- Input: $0.33 / 1M tokens.
- Cached input: $0.17 / 1M tokens.
- Output: $0.71 / 1M tokens.

### GPT-OSS 20B

- API model ID: `openai/gpt-oss-20b`
- Input: $0.17 / 1M tokens.
- Cached input: $0.09 / 1M tokens.
- Output: $0.36 / 1M tokens.

### Groq pricing and tier rules

- Use Groq's own hosted API prices, not the prices of another provider hosting the same model.
- GPT-OSS 120B is the larger, higher-capability candidate.
- GPT-OSS 20B is the smaller, lower-priced candidate.
- Their tier placement is a provisional cross-provider quality judgment, not a universal quality guarantee.
- Do not assign a price to Llama 3.1 8B or Llama 3.3 70B while the official catalogue marks them contact-sales.
- Do not invent a third model or duplicate either GPT-OSS model to fill a tier.

**Tier coverage limitation:** Groq currently has two selected publicly priced production open-weight model choices. The third distinct price-backed tier is unavailable under the current catalogue evidence.

## Catalogue policy

Each price record in code should include:

```ts
type PriceRecord = {
  provider: string;
  modelId: string;
  displayName: string;
  qualityTier: "frontier" | "mid" | "economy";
  inputUsdPerMillion: number;
  outputUsdPerMillion: number;
  cachedInputUsdPerMillion?: number;
  cacheWriteUsdPerMillion?: number;
  batchInputUsdPerMillion?: number;
  batchOutputUsdPerMillion?: number;
  checkedAt: string; // YYYY-MM-DD
  sourceUrl: string;
  notes?: string;
};
```

The current implementation treats catalogue values as USD and does not store a separate `currency` property.

Use provider-specific fields and pricing rules where a provider has special peak/off-peak, context-length, cache-duration, modality, or batch conditions.

Never silently apply a generic cache or batch multiplier to all providers.

### Required implementation rules

1. Store the exact official API model ID.
2. Store the official source URL and verification date for every price record.
3. Store input and output prices separately.
4. Store cached-input and cache-write prices separately.
5. Store batch prices only where official documentation publishes them.
6. Handle peak/off-peak rates with an explicit assumption or weighted calculation.
7. Exclude contact-sales models from savings calculations.
8. Do not treat aliases, thinking modes, or model versions behind the same API ID as distinct model choices.
9. Keep missing provider tiers visible in the UI and documentation.
10. Recheck all prices and model availability immediately before submission.

## Provider tier coverage summary

| Provider | Distinct publicly priced choices documented | Three price-backed tiers? |
|---|---:|---|
| OpenAI | 3 | Yes, subject to final verification |
| Anthropic | 3 | Yes, subject to final verification |
| Google Gemini | 3 | Yes, subject to final verification |
| Mistral | 3 | Yes |
| DeepSeek | 2 | No |
| Groq-hosted open-weight | 2 | No |

**Assignment limitation:** The current verified DeepSeek and Groq catalogues do not provide three distinct publicly priced choices. The project deliberately preserves this limitation instead of inventing rates, duplicating model IDs, or using contact-sales models in calculations.
