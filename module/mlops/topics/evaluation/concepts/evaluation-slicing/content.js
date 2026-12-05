export default {
  "id": "evaluation-slicing",
  "topic": "Evaluation",
  "title": "Evaluation slicing and worst-group quality",
  "curriculumConcept": "evaluation slicing",
  "scenario": "Regional document classifier",
  "fundamentals": "Aggregate performance can hide failures in a small segment. Evaluation slices use documented, relevant group definitions and show sample support alongside metrics; overlapping slices must not be summed as disjoint groups.",
  "architecture": "Join labeled outcomes with permitted segment metadata, compute per-slice counts and accuracy, identify adequately supported weak slices, hold release if a required segment lacks enough evidence.",
  "example": "In the illustrative regional document classifier scenario, the baseline model computes overall: 0.853846; worst: 0.3; insufficient: []; eligible: false. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Group accuracy=correct/n; global accuracy=Σ correct/Σn for disjoint groups; worst-group accuracy=min over sufficiently supported groups.",
  "code": "import pandas as pd\ndf[\"correct\"] = df[\"label\"] == df[\"prediction\"]\nreport = df.groupby(\"slice\")[\"correct\"].agg([\"size\", \"mean\"])",
  "failure": "The alternate scenario lowers sample support for a small group. A high overall score does not establish that group quality is acceptable; report insufficient evidence separately.",
  "production": "Use a slice registry, predeclare minimum sample size, uncertainty and policy thresholds. Protect sensitive attributes and use approved fairness audits where appropriate.",
  "assessment": "Explain why overall accuracy can increase while a regional slice becomes worse. What should happen when a mandatory slice lacks labels?",
  "experiment": "Edit the inputs for evaluation slicing and worst-group quality; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://scikit-learn.org/stable/modules/model_evaluation.html"
  ],
  "choices": {},
  "language": "python"
};
