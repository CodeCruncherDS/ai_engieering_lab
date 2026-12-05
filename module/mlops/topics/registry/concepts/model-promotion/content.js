export default {
  "id": "model-promotion",
  "topic": "Registry",
  "title": "Governed model promotion and quality gates",
  "curriculumConcept": "promotion",
  "scenario": "Credit-risk candidate release",
  "fundamentals": "Promotion is a controlled decision that a candidate is eligible for the next lifecycle stage or environment. It combines offline quality, operational metrics, compatibility, security and authorization evidence. Registry tags and aliases can record intent, but promotion gates are typically enforced by a release pipeline or service rather than implicit registry behavior.",
  "architecture": "Evaluate a candidate on an immutable holdout; validate threshold and relative quality against the champion, latency, signature and artifact provenance. Require independent approval where policy demands it. If all gates pass, update the desired version under a release lock and record evidence. Deployment and post-release monitoring are separate steps; maintain rollback capability.",
  "example": "A credit-risk candidate improves AUC but must not exceed the latency SLO or subgroup disparity threshold. The lab computes each gate, rejects missing approval or failed compatibility and only advances the simulated Champion pointer if all conditions pass. A failing latency metric demonstrates why accuracy alone cannot decide production promotion.",
  "math": "Quality gate: candidate AUC ≥ absolute minimum and candidate−champion ≥ minimum improvement. Operational gates: p95 ≤ max latency; disparity ≤ max disparity; signature and integrity valid; approval when required. Promotion = conjunction of all gates. Real acceptance thresholds require business validation and statistically meaningful evaluation.",
  "code": "from mlflow import MlflowClient\nclient = MlflowClient()\nchecks = [auc >= min_auc, auc - champion_auc >= min_gain,\n          p95_ms <= max_p95, signature_valid, artifact_verified, approved]\nif not all(checks):\n    raise RuntimeError(\"Promotion gates failed\")\n# Execute under an external release lock; record an immutable approval event.\nclient.set_registered_model_alias(model_name, \"champion\", candidate_version)",
  "failure": "Missing labels, biased evaluation, failed signature or insufficient sample size can invalidate quality evidence. Fail closed if mandatory checks are absent. The alternate sequence exceeds latency limits, so the current Champion remains unchanged. Use a canary or shadow deployment to validate runtime behavior after registry promotion.",
  "production": "Separate candidate evaluation, approver and deployment identities. Store signed or authenticated gate evidence and immutable metric datasets, and record release timestamps and policy version. Use per-segment metrics and uncertainty estimates; avoid selecting models by a single aggregate score. Enforce environment-specific permissions, retention and rollback policy.",
  "assessment": "Q: Why separate registration, promotion and deployment? A: They establish artifact identity, eligibility and runtime activation respectively. Exercise: make the candidate better but too slow; then remove approval. Identify the required remediation for each blocked gate.",
  "experiment": "Adjust quality, latency, disparity, signature, integrity and approval controls. Observe the exact gates and pointer decision.",
  "references": [
    "https://mlflow.org/docs/latest/ml/model-registry/workflow/",
    "https://docs.databricks.com/gcp/en/machine-learning/manage-model-lifecycle/"
  ],
  "choices": {},
  "language": "python"
};
