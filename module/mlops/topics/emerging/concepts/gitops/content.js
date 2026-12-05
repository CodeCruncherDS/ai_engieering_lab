export default {
  "id": "gitops",
  "topic": "Emerging",
  "title": "GitOps reconciliation",
  "curriculumConcept": "GitOps",
  "scenario": "Model serving desired-state drift",
  "fundamentals": "GitOps declares desired state in versioned, immutable history and uses agents to pull and reconcile actual state continuously. A commit alone is not deployment proof.",
  "architecture": "Review desired model version and runtime configuration, let the reconciler compare observed resources, apply authorized changes, and surface drift. Pruning must be explicitly governed.",
  "example": "The desired model changes from v2 to v3 and image identity changes. A debug resource exists only in observed state. Automatic sync reconciles the two intended changes; pruning is disabled, so debug remains drift. The example describes resource keys rather than deploying them. This is synthetic instructional data.",
  "math": "Drift = number of keys with different desired and observed values; remaining drift = detected − applied in this simplified one-pass model.",
  "code": "for key in desired.keys() | observed.keys():\n    if desired.get(key) != observed.get(key):\n        report_drift(key)\n        if authorized(key):\n            reconcile(key)",
  "failure": "Disabling automatic sync leaves all detected drift pending. Extra observed keys remain when pruning is disabled.",
  "production": "Use signed reviewed commits, pinned artifacts, environment separation and reconciliation status. Secret values must not be committed. This lesson does not configure repository workflows.",
  "assessment": "How would you handle an emergency manual change without causing an endless reconciliation loop?",
  "experiment": "Change the parameters of gitops reconciliation and compare the computed outcomes. No external infrastructure is contacted.",
  "references": [
    "https://opengitops.dev/",
    "https://docs.cloud.google.com/architecture/framework/perspectives/ai-ml/reliability"
  ],
  "choices": {},
  "language": "python"
};
