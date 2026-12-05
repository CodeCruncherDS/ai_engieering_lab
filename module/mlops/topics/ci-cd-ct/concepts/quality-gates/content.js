export default {
  "id": "quality-gates",
  "topic": "CI/CD/CT",
  "title": "Model release quality gates",
  "curriculumConcept": "quality gates",
  "scenario": "Demand forecast release policy",
  "fundamentals": "Quality gates combine offline accuracy, latency, compatibility and security evidence. Missing evidence must not be silently interpreted as a successful check.",
  "architecture": "An evaluation pipeline produces immutable evidence; a policy evaluator checks quality, latency and security; a release service records failed gate reasons and rejects incomplete evidence.",
  "example": "In the illustrative demand forecast release policy scenario, the baseline computation produces passed: true; failed: []. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "For an error metric, relative improvement = (old−new)/old; absolute and relative thresholds both apply.",
  "code": "assert candidate_mae <= max_mae\nassert (champion_mae - candidate_mae) / champion_mae >= min_gain\nassert p95_ms <= latency_budget",
  "failure": "The alternate scenario changes p95. The calculated outcome becomes passed: false; failed: [\"Latency\"]. Increase latency beyond its threshold. Compute relative MAE improvement and explain why a better model is still rejected. Record policy version, dataset fingerprint, metric provenance and authorized exceptions. Enforce per-segment acceptance where harm is unequal.",
  "production": "Record policy version, dataset fingerprint, metric provenance and authorized exceptions. Enforce per-segment acceptance where harm is unequal.",
  "assessment": "Increase latency beyond its threshold. Compute relative MAE improvement and explain why a better model is still rejected. Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for model release quality gates; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning"
  ],
  "choices": {},
  "language": "python"
};
