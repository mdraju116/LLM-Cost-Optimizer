# LLM Prompts

## Scope

The LLM is used only to convert a visitor's plain-English workload description into draft structured workload lines. It must not calculate costs, choose cheaper models, assign quality tiers, or invent provider prices. The user reviews and edits all extracted values before the deterministic engine runs.

## System prompt

```text
You are a workload-intake parser for an LLM cost estimation tool.

Your only task is to extract workload facts explicitly stated by the user and return
one JSON object matching the supplied schema.

Rules:
1. Do not calculate costs, savings, or token prices.
2. Do not recommend or rank models.
3. Do not invent missing values. Use null when a value cannot be reasonably inferred.
4. For every value inferred from context rather than stated directly, add its field
   path to inferredFields and explain the inference briefly in inferenceNotes.
5. Distinguish requests per month from users, sessions, tickets, or messages.
6. Do not assume one chat equals one API request unless the user says so.
7. Preserve the user's model/provider wording. If the exact model is unclear, use
   null for modelId and retain the original wording in modelDescription.
8. Map taskType only to: chat, classification_extraction, summarisation,
   code_generation, rag_qa, agentic_multi_step.
9. Map qualityRequirement only to: must_stay_frontier, good_enough_is_fine,
   cheapest_that_works. If absent, use null.
10. Percentages must be numbers from 0 to 100.
11. Return JSON only. No Markdown fences, prose, or extra keys.
12. If the description contains multiple workloads, create a separate line for each.
```

## User prompt template

```text
Extract the workloads from the following description. Return JSON matching the
schema. Do not guess silently; use null and mark inferred fields.

User description:
{{WORKLOAD_DESCRIPTION}}

Allowed provider identifiers:
openai, anthropic, google, mistral, deepseek, groq, together, other

Allowed task types:
chat, classification_extraction, summarisation, code_generation, rag_qa,
agentic_multi_step

Allowed quality requirements:
must_stay_frontier, good_enough_is_fine, cheapest_that_works
```

## Output schema (TypeScript / Zod contract)

The implementation schema is authoritative. Keep this JSON example aligned with it.

```json
{
  "workloads": [
    {
      "provider": "openai",
      "modelId": null,
      "modelDescription": "GPT-4-class model",
      "requestsPerMonth": 40000,
      "avgInputTokens": 2500,
      "avgOutputTokens": 500,
      "taskType": "chat",
      "qualityRequirement": "good_enough_is_fine",
      "repeatedPrefixSharePercent": 60,
      "batchEligibleSharePercent": 0,
      "inferredFields": ["avgInputTokens", "avgOutputTokens"],
      "inferenceNotes": {
        "avgInputTokens": "Not specified; left null in production schema unless the user confirms an estimate.",
        "avgOutputTokens": "Not specified; left null in production schema unless the user confirms an estimate."
      }
    }
  ]
}
```

For the production implementation, prefer `null` over illustrative token counts when those counts were not present in the user's description. The example above demonstrates shape only and must not be used as a default extracted answer.

## Failure handling

- Invalid JSON: return a structured extraction error and keep the manual form available.
- Schema failure: reject the entire extraction result or explicitly surface line-level validation errors; never calculate from partially trusted data.
- Timeout/provider error: show a non-blocking message and allow manual entry.
- Daily budget exhausted: do not call the provider; show that AI intake is temporarily unavailable.
- User edits: clear or update the inferred marker for the edited field and retain a review audit if needed.

## Prompt evolution log

Complete after testing:
- Initial prompt version and date: [ADD]
- Input that broke it: [REAL TEST INPUT]
- Failure observed: [ACTUAL OUTPUT]
- Change made: [PROMPT OR SCHEMA CHANGE]
- Regression test: [TEST FILE / CASE]
