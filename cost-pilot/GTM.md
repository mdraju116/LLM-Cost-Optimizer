# Go-to-Market Plan

## Target user

The initial target is a **staff-level or senior backend engineer / engineering manager at a 10–100-person B2B SaaS company** that has shipped one or more LLM-powered features and is paying for production API usage. The company is large enough to have recurring workloads and a meaningful bill, but too small to employ a dedicated inference-cost or ML-platform team. The buyer may be the CTO or VP Engineering; the hands-on user is usually the engineer responsible for the LLM integration.

This is deliberately narrower than “AI startups.” A company experimenting with a weekend prototype has little recurring spend to optimise. A large enterprise may already have procurement agreements and internal routing infrastructure. The first useful segment is a growing SaaS team whose LLM bill has become visible but whose engineers are still focused on product delivery.

## Trigger moment and search intent

The moment is usually a monthly cloud/API invoice review, a usage spike after a feature launch, or a finance question asking why gross margin fell. The engineer notices that a support assistant, document pipeline, or extraction job sends every request to the same expensive model. They search for phrases such as “reduce OpenAI API costs,” “LLM token cost calculator,” “Claude prompt caching savings,” “LLM batch API pricing,” or “cheaper alternative to [current model].”

The tool should meet that moment with a useful result before asking for an email. The first screen should explain what information is needed, and the results should show assumptions and sources so the user can challenge the estimate.

## Where to reach them

- Hacker News: Show HN, Launch HN, and relevant discussions about API bills and inference economics.
- Reddit: r/LocalLLaMA, r/MachineLearning, r/SaaS, and relevant engineering subreddits, following each community's self-promotion rules.
- Developer communities: LangChain and LlamaIndex communities, relevant MLOps/LLMOps Discords, and open-source routing/proxy communities.
- Newsletters: The Batch, TLDR, Latent Space, and engineering newsletters that cover production AI.
- X: Follow engineers writing about inference cost, model routing, LLMOps, and AI infrastructure. Share transparent before/after examples rather than generic launch claims.

## First 100 users in 30 days with no paid budget

**Days 1–5:** Publish a concise landing page, a public methodology page, and three worked example reports using clearly labelled synthetic workloads. Ensure every model price has a provider source and check date. Ask five engineers in the target segment to critique the assumptions.

**Days 6–10:** Publish a technical article explaining the cost equation and the difference between cache writes, cache reads, and batch pricing. Share it in relevant communities only where allowed. Ask for feedback, not an email signup.

**Days 11–15:** Launch a Show HN post and a Product Hunt upcoming page or launch listing when the product is stable. Include a short demo, known limitations, and a public example report. Respond to every technical question with evidence.

**Days 16–22:** Contact 30 engineering leads with a personalised note tied to a public LLM feature or engineering post. Offer to calculate one workload with them on a 15-minute call. Do not claim to know their spend or imply access to private billing data.

**Days 23–30:** Publish two anonymised case studies only with participant permission, improve the calculator based on observed confusion, and ask satisfied users to share their public report. Follow up with people who explicitly requested a price-change alert.

A plausible funnel target is 100 qualified visitors, 50 completed reports, 15 voluntary email saves, and 3 calls booked. These are hypotheses, not historical results.

## One distribution channel only Meterline could use

Meterline can offer a follow-on committed-capacity quote after the user has seen independent, transparent savings estimates. The product can identify workloads with enough predictable volume to justify a human review, then route only those users to Meterline's capacity team. A generic calculator cannot monetise this same handoff through its own committed API supply.

## Week-one success measures

Aim for 100 qualified visits, at least 40 completed reports, 60% completion among visitors who start the form, at least 10 voluntarily saved reports, and five pieces of substantive user feedback. Track source, workload size band, completion, and whether users trust the recommendation. Do not optimise for raw email volume at the expense of honest savings.
