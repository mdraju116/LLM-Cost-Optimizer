# Customer Conversations

> **Research status:** Three customer conversations documented. Participant details, dates, durations, quotes, purchasing responsibilities, and approximate spending figures are based on information supplied by the project researcher. Monthly spending figures are estimates, not independently verified billing records.
>
> **Attribution:** All three participants permitted role-only attribution. Names and identifying organization details are therefore excluded from the interview records.

---

## Conversation 1 — Talent Management Executive

- **Role:** Talent Management Executive
- **Organization type:** Technology/education
- **Reported company size:** 51–200 employees
- **AI tools used:** Google Antigravity Premium (reported by researcher)
- **Date:** 20 December 2026
- **Duration:** 13 minutes
- **LLM API purchasing responsibility:** Influences LLM API purchasing
- **Approximate monthly LLM API spend:** About US$10 (estimate)
- **Attribution permission:** Role only

### Direct quotes

1. "We use AI-powered tools for different productivity tasks, such as generating content, summarizing information, and improving internal workflows. However, I am not personally responsible for managing the technical API integrations."
2. "From a management perspective, the main concern would be whether AI adoption is generating enough value to justify its expenses."
3. "Yes, a simple report showing current spending, potential savings, and alternative options could help management understand AI-related costs."

### Notes

The participant works as a Talent Management Executive at an organization with an approximate reported employee range of 51–200. The researcher reports that the participant uses Google Antigravity Premium for AI-assisted work.

From a business and management perspective, the conversation explored how AI tools are adopted in professional workflows and how their value is evaluated. Relevant considerations include productivity improvements, subscription expenses, organizational AI adoption, and whether employees or departments have separate budgets for AI services.

The participant influences LLM API purchasing decisions but is not personally responsible for managing technical API integrations. The reported monthly API spend of approximately US$10 is an estimate and should not be confused with the price of an individual premium AI subscription.

The conversation highlighted the importance of understanding whether AI adoption generates enough business value to justify its expenses. A cost report may therefore be more useful to management when it explains not only potential savings but also the business value and assumptions behind the estimates.

**Most surprising insight:** Management may be interested in AI cost optimization, but reducing expenses alone is not enough. Decision-makers also want to understand whether AI adoption delivers sufficient value.

**Potential product change:** Make Cost Pilot reports easier for non-engineering decision-makers to understand. Include clear explanations of estimated savings, assumptions, and the potential business value of optimization.

---

## Conversation 2 — Software Engineer

- **Role:** Software Engineer
- **Organization type:** Software development
- **Reported company size:** 11–50 employees
- **AI tools used:** Claude Premium (reported by researcher)
- **Date:** 21 December 2026
- **Duration:** 10 minutes
- **LLM API purchasing responsibility:** Decision maker
- **Approximate monthly LLM API spend:** About US$60–120 (estimate)
- **Attribution permission:** Role only

### Direct quotes

1. "One possible problem is that developers underestimate how frequently an endpoint will be called. A feature that looks inexpensive during development can become expensive when usage increases."
2. "I would consider using smaller models for simple tasks, caching repeated requests, reducing unnecessary context, and using batch processing where appropriate."
3. "The calculation should use actual token consumption and current provider pricing. I would not trust an estimate that only compares model names without considering input and output tokens."

### Notes

The participant works as a Software Engineer at a software development organization with an approximate reported company size of 11–50 employees. The researcher reports that the participant uses a Claude Premium subscription.

The conversation explored the developer perspective on AI-assisted software development, including code generation, debugging, productivity, and the cost of accessing advanced AI capabilities.

The participant is a decision-maker for LLM API purchasing, with an estimated monthly API spend of approximately US$60–120. This figure is an estimate rather than independently verified billing data. A premium Claude subscription and direct Anthropic API usage are separate expenses and should not be combined without confirmation.

An important concern raised was the risk of underestimating request volume. A feature that appears inexpensive during development may become expensive when its usage increases in production.

The participant also highlighted several optimization opportunities: using smaller models for simpler tasks, caching repeated requests, reducing unnecessary context, and applying batch processing where appropriate.

For Cost Pilot, this feedback supports collecting workload information such as monthly request volume, input tokens, output tokens, workload type, and quality requirements. Recommendations should consider technical suitability rather than selecting alternatives based on price alone.

**Most surprising insight:** Cost risk can come from underestimating how frequently an endpoint is called, not only from model pricing. Production usage can make an apparently inexpensive feature costly.

**Potential product change:** Improve model recommendation explanations by showing why a cheaper model may suit a particular workload, while making quality and performance trade-offs clear.

---

## Conversation 3 — InfraOps

- **Role:** InfraOps
- **Organization type:** Cloud services
- **Reported company size:** 11–50 employees
- **AI tools used:** Claude Premium and Cursor Premium (reported by researcher)
- **Date:** 21 December 2026
- **Duration:** 12 minutes
- **LLM API purchasing responsibility:** Decision maker
- **Approximate monthly LLM API spend:** About US$30–60 (estimate)
- **Attribution permission:** Role only

### Direct quotes

1. "Visibility is important. If different services generate expenses independently, it becomes difficult to understand which service is responsible for increased costs."
2. "I would prefer a report that clearly explains current costs, possible savings, and the assumptions behind the calculations. Recommendations should be technically realistic."
3. "An estimate without clear assumptions is difficult to trust. It should explain request volume, token consumption, pricing, and the expected quality of the alternative model."

### Notes

The participant works in Infrastructure Operations and has a background in network operations. The researcher reports that the participant uses Claude Premium and Cursor Premium.

The conversation explored monitoring, resource utilization, operational visibility, and technology cost management. These topics are relevant to technical teams that need to identify unexpected usage increases and understand which services are responsible for additional expenses.

The participant is a decision-maker for LLM API purchasing, with an estimated monthly API spend of approximately US$30–60. This is an approximate figure and has not been independently verified.

An important distinction is that cloud infrastructure expenses, AI subscriptions, and direct LLM API expenses are separate categories. The use of premium AI subscriptions does not, by itself, establish direct API expenditure.

The participant emphasized the importance of visibility when different services generate expenses independently. A centralized view of workload-level costs could help technical teams understand where spending increases originate.

The conversation also reinforced the need for transparent cost estimates. Reports should explain request volume, token consumption, provider pricing, and the expected quality of alternative models. Recommendations should be technically realistic rather than based only on lower prices.

**Most surprising insight:** Understanding which service caused an increase in spending can be as important as knowing the total cost.

**Potential product change:** Add clearer workload-level cost breakdowns and transparent calculation assumptions to Cost Pilot's reports.

---

## Spending and purchasing responsibility summary

| Participant role            | Purchasing responsibility | Estimated monthly LLM API spend |
| --------------------------- | ------------------------- | ------------------------------: |
| Talent Management Executive | Influencer                |                           \~$10 |
| Software Engineer           | Decision maker            |                       \~$60–120 |
| InfraOps                    | Decision maker            |                        \~$30–60 |

**Important:** These are approximate participant-reported estimates. They should not be presented as audited company expenditure or verified API billing. Premium AI subscriptions and direct API usage are different billing categories.

---

## Cost Pilot report used during research

The following example was generated using Cost Pilot and served as a discussion artifact during the conversations.

| Metric                    | Estimated amount |
| ------------------------- | ---------------: |
| Current monthly cost      |        $1,140.00 |
| Optimized monthly cost    |           $61.17 |
| Estimated monthly savings |        $1,078.83 |
| Estimated annual savings  |       $12,945.95 |
| Estimated savings rate    |            94.6% |

The report compares three workloads involving OpenAI, Gemini, and Claude models and recommends Mistral Small 4 as an alternative.

The report helped provide a concrete example of how Cost Pilot presents current costs, alternative model recommendations, and potential savings.

The figures are estimates generated by Cost Pilot, not verified savings achieved by any participant. Actual results depend on workload characteristics, token consumption, model suitability, and provider pricing.

**Calculation note:** Multiplying the displayed monthly savings of $1,078.83 by 12 gives $12,945.96. The displayed annual savings of $12,945.95 differs by one cent, so the report's rounding should be checked.

---

## Cross-conversation synthesis

The three conversations provided perspectives from management, software development, and infrastructure operations.

### 1. Management perspective

The Talent Management Executive highlighted the importance of understanding whether AI adoption creates enough value to justify its expense. This suggests that cost reports should communicate business value in addition to financial savings.

### 2. Software engineering perspective

The Software Engineer emphasized the importance of realistic workload estimates, especially request volume and token consumption. The conversation also highlighted optimization techniques such as caching, smaller models, reducing unnecessary context, and batch processing.

### 3. Infrastructure perspective

The InfraOps participant emphasized operational visibility and transparent cost attribution. Understanding which service generates additional expenses can help technical teams investigate unexpected cost increases.

### Common themes

Across the three conversations, several themes emerged:

- **Cost transparency:** Users need to understand where AI-related expenses originate.
- **Realistic estimates:** Request volume and input/output token consumption matter when estimating costs.
- **Practical optimization:** Lower-cost models and techniques such as caching should be considered where technically appropriate.
- **Quality awareness:** A cheaper model should not be recommended if it cannot meet the workload's quality requirements.
- **Clear reporting:** Reports should explain their assumptions and make potential savings understandable to both technical and non-technical audiences.

### Product improvements informed by the conversations

1. **Transparent calculations:** Show request volume, input tokens, output tokens, and provider pricing behind every estimate.
2. **Workload-level breakdowns:** Make it easier to identify which workload contributes most to overall spending.
3. **Explainable recommendations:** Explain why an alternative model is recommended and what quality trade-offs may apply.
4. **Optimization opportunities:** Present relevant options such as caching, smaller models, and batch processing.
5. **Management-friendly reports:** Communicate estimated savings and business implications in simple language.

### Research limitations

This research consists of three short conversations with participants from different professional roles. The reported API spending figures are approximate estimates, not independently verified billing records.

The participants' use of premium AI subscriptions does not establish that those subscriptions are direct API expenses. Their reported API purchasing responsibilities and estimates should be treated as participant-provided research information rather than audited organizational data.

The sample is small and should not be treated as representative of the wider market. Further interviews and real usage data would help validate the findings and prioritize product improvements.

### Conclusion

The conversations suggest that Cost Pilot should do more than compare model prices. It should help users understand their AI workload costs, identify where spending originates, evaluate realistic optimization opportunities, and trust the assumptions behind its recommendations.

The strongest product direction emerging from these discussions is **transparent, workload-based AI cost optimization with technically realistic recommendations**.
