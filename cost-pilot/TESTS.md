# Automated Tests

> Replace the example paths with the actual test files and test names in the repository. The minimum is eight automated tests: at least five cost-engine tests (including a no-double-counting test) and at least two LLM-output validation tests.

## Cost engine (minimum five)

| Test file | Test case | Expected result |
|---|---|---|
| `src/lib/cost-engine.test.ts` | Calculates baseline input and output token cost | Exact expected monthly cost from fixture rates |
| `src/lib/cost-engine.test.ts` | Calculates model downgrade scenario | Uses replacement model prices and preserves workload volume |
| `src/lib/cost-engine.test.ts` | Calculates prompt-cache read/write scenario | Applies provider-specific cache rules only to repeated-prefix tokens |
| `src/lib/cost-engine.test.ts` | Calculates batch-eligible traffic | Applies batch price only to eligible share |
| `src/lib/cost-engine.test.ts` | Prevents lever double-counting | Sequential scenario total is not the sum of overlapping independent savings |
| `src/lib/cost-engine.test.ts` | Calculates routing split | Weighted small-model and retained-model costs sum to the routed scenario |
| `src/lib/cost-engine.test.ts` | Applies 20% committed-capacity assumption | Discount is explicit and applied once to eligible residual spend |

## LLM extraction validation (minimum two)

| Test file | Test case | Expected result |
|---|---|---|
| `src/lib/intake-schema.test.ts` | Accepts valid structured workload output | Parsed object conforms to schema |
| `src/lib/intake-schema.test.ts` | Rejects malformed or incomplete output | Validation error; no cost calculation is triggered |
| `src/lib/intake-schema.test.ts` | Marks inferred fields | Missing/ambiguous values are flagged and surfaced for review |

## Additional recommended tests

- Public report serializer omits email and company name.
- Input size limit rejects oversized descriptions.
- Rate limiter blocks requests over the configured threshold.
- Daily budget guard prevents calls once the configured ceiling would be exceeded.
- Manual form works when extraction is disabled or throws.
- Unknown model IDs and stale price catalogue versions fail safely.
- Zero requests, zero tokens, and 100% cache/batch edge cases do not produce `NaN` or negative costs.

## How to run

```bash
npm test
```

Record the actual command, test runner, and result here. CI must run the same test suite.
