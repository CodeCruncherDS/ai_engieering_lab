export default {
  "id": "adaptive-retraining",
  "topic": "Emerging",
  "title": "Adaptive retraining admission",
  "curriculumConcept": "adaptive retraining",
  "scenario": "Delayed-label model refresh",
  "fundamentals": "Adaptive retraining responds to evidence of distribution shift or performance deterioration instead of relying only on a fixed schedule. A drift alert is not automatic proof of concept drift.",
  "architecture": "Evaluate monitored windows with available labels, require minimum evidence and cooldown, then start candidate training; validate candidate offline and online before promotion.",
  "example": "At day 4, drift is 0.30 and accuracy 0.82 with 1,200 labels; training is admitted. Day 5 is blocked by the four-day cooldown. Day 9 admits another candidate. Raising minimum label support to 2,000 suppresses both triggers. This is synthetic instructional data.",
  "math": "Train candidate when (drift ≥ threshold OR accuracy below floor) AND enough labels AND cooldown elapsed.",
  "code": "if (drift >= drift_limit or accuracy < accuracy_floor) and labels >= min_labels and cooldown_elapsed:\n    enqueue_candidate_training(dataset_version)",
  "failure": "Insufficient labels suppress all triggers in the alternate scenario. This prevents expensive training on evidence-poor windows but may delay recovery.",
  "production": "Use delayed-label-aware windows, segment checks, freshness, change-point diagnosis and retraining budgets; distinguish training admission from production promotion.",
  "assessment": "What would you do if feature drift increases but labelled performance remains stable?",
  "experiment": "Change the parameters of adaptive retraining admission and compare the computed outcomes. No external infrastructure is contacted.",
  "references": [
    "https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning/",
    "https://docs.cloud.google.com/architecture/framework/perspectives/ai-ml/reliability"
  ],
  "choices": {},
  "language": "python"
};
