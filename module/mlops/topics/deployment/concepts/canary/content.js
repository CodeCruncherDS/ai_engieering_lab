export default {
  "id": "canary",
  "topic": "Deployment",
  "title": "Canary deployment",
  "curriculumConcept": "canary",
  "scenario": "Fraud model progressive release",
  "fundamentals": "A canary sends a bounded fraction of requests to a candidate, evaluates candidate-specific quality and operational signals, then advances or stops. Aggregate error can hide a bad small cohort.",
  "architecture": "Deploy an isolated candidate, pass readiness, assign a stable cohort through a weighted router, measure candidate-specific error and latency, then hold, advance or revert traffic. Keep the stable endpoint warm.",
  "example": "In the illustrative fraud model progressive release scenario, the baseline computation produces decision: \"advance\"; promoted: true; finalWeight: 100. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "aggregate error = (1−w)×champion error + w×candidate error. Require minimum candidate exposure and independent candidate thresholds.",
  "code": "if candidate_requests >= min_requests and candidate_errors / candidate_requests <= max_error:\n    advance_traffic()\nelse:\n    hold_or_rollback()",
  "failure": "The alternate scenario changes candidateError. The calculated outcome becomes decision: \"rollback\"; promoted: false; finalWeight: 0. Raise candidate error. Calculate aggregate expected error at 5% exposure and explain why the candidate-specific gate still blocks rollout. Use stable cohort assignment, windowed metrics, readiness checks and rollback. Do not promote on sparse evidence; keep champion capacity available.",
  "production": "Use stable cohort assignment, windowed metrics, readiness checks and rollback. Do not promote on sparse evidence; keep champion capacity available.",
  "assessment": "Raise candidate error. Calculate aggregate expected error at 5% exposure and explain why the candidate-specific gate still blocks rollout. Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for canary deployment; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://kserve.github.io/website/docs/reference/crd-api"
  ],
  "choices": {},
  "language": "python"
};
