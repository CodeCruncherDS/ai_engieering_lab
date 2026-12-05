export default {
  "id": "error-budgets",
  "topic": "Observability",
  "title": "Error budgets and burn rates",
  "curriculumConcept": "error budgets",
  "scenario": "Multi-window availability incident",
  "fundamentals": "An SLO error budget permits a defined fraction of bad eligible events over the compliance window. Burn rate normalizes observed bad fraction by the allowed fraction. Multi-window alerts combine a long observation with a short confirmation window.",
  "architecture": "Aggregate good/bad counts over the compliance window; calculate normalized error-budget burn for nested long and short windows and page only when both exceed the policy threshold.",
  "example": "In the illustrative multi-window availability incident scenario, the baseline computation produces budget: 1000; remaining: -500; consumedFraction: 1.5; longBurn: 20; shortBurn: 30; page: true. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "Budget=(1−SLO)×total requests; burn=(bad/requests)/(1−SLO); alert requires both configured burn thresholds and sufficient traffic.",
  "code": "burn_rate = (bad_requests / total_requests) / (1 - slo)\npage = long_burn > threshold and short_burn > threshold",
  "failure": "The alternate scenario changes shortBad. The calculated outcome becomes budget: 1000; remaining: -500; consumedFraction: 1.5; longBurn: 20; shortBurn: 1; page: false. Lower the short-window bad count. Explain why the long-window breach alone no longer pages. Do not compare burn rates across inconsistent SLI definitions. Use event counts and explicitly handle zero traffic. Error budgets inform release decisions but do not replace incident severity judgment.",
  "production": "Do not compare burn rates across inconsistent SLI definitions. Use event counts and explicitly handle zero traffic. Error budgets inform release decisions but do not replace incident severity judgment.",
  "assessment": "Lower the short-window bad count. Explain why the long-window breach alone no longer pages. Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for error budgets and burn rates; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://sre.google/workbook/alerting-on-slos/"
  ],
  "choices": {},
  "language": "python"
};
