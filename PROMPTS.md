# LLM Prompts

## Scope and safety boundary

Gemini turns a plain-English description into draft workload rows. It does not calculate cost or savings. The deterministic backend calculator uses the verified pricing catalogue. The frontend keeps extracted rows editable before report creation.

The provider response schema is intentionally compact. The backend parses the returned JSON and validates it with `intakeResultSchema` and the shared Zod workload schema before returning any rows to the frontend.

## Current prompt contract

The system instruction in `cost-pilot-backend/src/modules/intake/intake.service.ts` asks Gemini to:

- Return workload data matching the provided JSON schema and only use the six priced providers, supported task types, and supported quality requirements.
- Use a provider/model pair from the live catalogue in code.
- Mark every guessed or defaulted field in `inferredFields` by workload index and field name.
- Use these defaults for missing values: 10,000 monthly requests, 1,000 input tokens/request, 300 output tokens/request, `chat`, `good_enough`, and zero cacheable/batch shares.
- For an unknown current model, use the configured Gemini model and mark the provider and model fields as inferred.
- Never calculate costs, savings, or recommendations.

### Full system prompt

The backend assembles this exact system instruction. The catalogue and configured model are interpolated at runtime; the lists below show the current values documented in this repository.

```text
Convert the user's description into structured LLM workload lines. Do not calculate cost, savings, or model recommendations. Allowed providers: openai, anthropic, google, mistral, deepseek, groq. Allowed task types: chat, classification_extraction, summarization, code_generation, rag_qa, agentic. Allowed quality requirements: must_stay_frontier, good_enough, cheapest_that_works. Use a provider and modelId pair from this priced catalog: openai/gpt-6.3-astra, openai/gpt-6.2-sol, openai/gpt-6-luna, anthropic/claude-opus-5-5, anthropic/claude-sonnet-5-5, anthropic/claude-haiku-5-5, google/gemini-4-carbon, google/gemini-3.8-flash, google/gemini-3.1-flash-lite, mistral/mistral-large-4, mistral/mistral-small-2603, mistral/ministral-3b-2512, deepseek/deepseek-v4-pro, deepseek/deepseek-flash, groq/openai/gpt-oss-120b, groq/openai/gpt-oss-20b. Preserve supplied values exactly where possible. Mark every guessed or defaulted field in inferredFields using workloadIndex and field. If a value is missing, use a conservative default: 10000 monthly requests, 1000 input tokens, 300 output tokens, chat, good_enough, 0 cacheable share, 0 batch share. For an unknown current model use provider google and modelId gemini-3.1-flash-lite, and mark both inferred. Return only data matching the provided JSON schema.
```

The user message is the trimmed description from the request body. The provider call requests JSON output with the response schema below, a 768-token output limit, and a 30-second timeout.

### Provider response JSON schema

```json
{
  "type": "object",
  "properties": {
    "workloads": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "provider": { "type": "string", "enum": ["openai", "anthropic", "google", "mistral", "deepseek", "groq"] },
          "modelId": { "type": "string" },
          "monthlyRequests": { "type": "number" },
          "inputTokensPerRequest": { "type": "number" },
          "outputTokensPerRequest": { "type": "number" },
          "taskType": { "type": "string", "enum": ["chat", "classification_extraction", "summarization", "code_generation", "rag_qa", "agentic"] },
          "qualityRequirement": { "type": "string", "enum": ["must_stay_frontier", "good_enough", "cheapest_that_works"] },
          "cacheableInputSharePercent": { "type": "number" },
          "batchEligibleSharePercent": { "type": "number" }
        },
        "required": ["provider", "modelId", "monthlyRequests", "inputTokensPerRequest", "outputTokensPerRequest", "taskType", "qualityRequirement", "cacheableInputSharePercent", "batchEligibleSharePercent"]
      }
    },
    "inferredFields": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": { "workloadIndex": { "type": "integer" }, "field": { "type": "string" } },
        "required": ["workloadIndex", "field"]
      }
    }
  },
  "required": ["workloads", "inferredFields"]
}
```

### Allowed enum values

```text
Providers: openai, anthropic, google, mistral, deepseek, groq
Task types: chat, classification_extraction, summarization, code_generation, rag_qa, agentic
Quality requirements: must_stay_frontier, good_enough, cheapest_that_works
```

### Response shape

`POST /api/v1/intake` accepts `{ "description": "..." }` and returns a standard API `{ "data": ... }` envelope. Its data contains `workloads` and `inferredFields`:

```json
{
  "workloads": [
    {
      "provider": "openai",
      "modelId": "gpt-6.2-sol",
      "monthlyRequests": 40000,
      "inputTokensPerRequest": 2500,
      "outputTokensPerRequest": 500,
      "taskType": "chat",
      "qualityRequirement": "good_enough",
      "cacheableInputSharePercent": 0,
      "batchEligibleSharePercent": 0
    }
  ],
  "inferredFields": [
    { "workloadIndex": 0, "field": "monthlyRequests" }
  ]
}
```

All nine workload fields are required by the Gemini response schema. `modelId` is a string, not nullable. The backend accepts 1â€“20 extracted workloads and up to 200 inferred-field markers. Each workload is checked against the shared Zod schema: positive monthly requests, nonnegative token counts, bounded values, supported enums, and percentages from 0 to 100. The calculator accepts up to 50 total rows, so the frontend enforces that aggregate limit when appending AI results.

The example is illustrative only. Gemini should mark a field inferred when it supplies a default; it must not represent an unstated value as user-provided.

## Failure handling

- Missing Gemini configuration or an unpriced configured intake model returns a service error; manual workload entry remains available.
- Invalid JSON, empty output, provider failures, or Zod schema failures are rejected. The backend does not calculate from partial or unvalidated output.
- Intake descriptions are trimmed and limited by `MAX_INTAKE_CHARS` (default 4,000); the provider call has a 30-second timeout and 768-token output limit.
- A daily budget reservation is required before the provider call. Provider token usage updates recorded spend when returned.
- The UI appends valid extracted rows after existing workloads and leaves them editable. On failure, existing manual rows remain available.

## Prompt evolution log

- **Initial issue (2026-12-20):** Passing the complete generated schema to Gemini produced a 400 response because the provider reported too many schema states. A separate response used unsupported enum values such as `support chat` and `medium`.
- **Change:** Replaced the large generated provider schema with a compact explicit JSON schema, enumerated the allowed provider/task/quality values in the system instruction, and retained full Zod validation after generation. Missing values now receive documented defaults and are marked in `inferredFields`.
- **Verification:** The original workload description returned HTTP 200 with 500,000 monthly requests, 800 input tokens, 250 output tokens, `chat`, and `good_enough`. This was a live manual provider check; there is no provider-backed automated regression test.
- **Follow-up:** Keep the enum list and example aligned with `intake.service.ts` and `intake.validation.ts` whenever the API contract changes.


