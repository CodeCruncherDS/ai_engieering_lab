export default {
  "id": "slos-slis",
  "topic": "Observability",
  "title": "Service level indicators and objectives",
  "curriculumConcept": "SLOs",
  "scenario": "Inference availability and latency objective",
  "fundamentals": "An SLI is a measured proportion of good eligible events; an SLO defines the target over a stated measurement window. A combined good request can require success and latency under a threshold. An SLA is a contractual agreement, not simply an SLO.",
  "architecture": "Classify each eligible request by status and latency, aggregate good and bad event counts, and compare the ratio against the objective over the same window.",
  "example": "In the illustrative inference availability and latency objective scenario, the baseline computation produces sli: 0.6; compliant: false; bad: 2; allowedBad: 1. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "SLI=good/eligible; compliance=SLI≥target; allowed bad events=floor((1−target)×eligible).",
  "code": "good = (requests.status == 200) & (requests.latency_ms <= 100)\nsli = good.sum() / len(requests)",
  "failure": "The alternate scenario changes latencyBudget. The calculated outcome becomes sli: 0.8; compliant: true; bad: 1; allowedBad: 1. Increase the latency budget. Compare the compliance decision and explain why changing an SLO threshold after an incident is not a legitimate recovery. Define eligible requests, instrumentation boundaries and exclusions before measuring. Use request-weighted aggregation rather than averaging hourly percentages.",
  "production": "Define eligible requests, instrumentation boundaries and exclusions before measuring. Use request-weighted aggregation rather than averaging hourly percentages.",
  "assessment": "Increase the latency budget. Compare the compliance decision and explain why changing an SLO threshold after an incident is not a legitimate recovery. Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for service level indicators and objectives; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://sre.google/workbook/alerting-on-slos/"
  ],
  "choices": {},
  "language": "python"
};
