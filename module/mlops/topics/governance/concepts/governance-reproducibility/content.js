export default {
  "id": "governance-reproducibility",
  "topic": "Governance",
  "title": "Reproducibility evidence for audit",
  "curriculumConcept": "reproducibility",
  "scenario": "Independent rebuild of a forecasting release",
  "fundamentals": "Governance reproducibility asks whether an independent reviewer can establish what produced a deployed artifact and rerun the recorded procedure within a declared tolerance. Bitwise equality is not always achievable across nondeterministic kernels or hardware.",
  "architecture": "Compare the recorded code, data snapshot, environment, configuration and seed to the replay manifest, verify the independent evaluation metric and, when required, compare the artifact digest.",
  "example": "In the illustrative independent rebuild of a forecasting release scenario, the baseline model computes matched: 5; metricDelta: 0.001; bitwiseMatch: false; reproduced: true. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Manifest match requires all required identity fields. Metric parity requires |replay−recorded|≤tolerance; bitwise artifact match is a separate optional requirement.",
  "code": "required = [\"code\", \"data\", \"environment\", \"config\", \"seed\"]\nassert all(original[k] == replay[k] for k in required)\nassert abs(original_score - replay_score) <= tolerance",
  "failure": "The alternate replay uses a different dataset version. Similar scores cannot demonstrate reproduction of the original experiment; block the evidence claim and rerun with pinned inputs.",
  "production": "Retain immutable manifests, dependency locks, hardware context, deterministic settings, evaluation definitions and retention policy. Record exceptions for non-deterministic runs.",
  "assessment": "Differentiate reproducibility of a procedure, statistical parity and byte-for-byte repeatability. What must be retained for an independent audit?",
  "experiment": "Edit the inputs for reproducibility evidence for audit; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://www.nist.gov/itl/ai-risk-management-framework",
    "https://mlflow.org/docs/latest/ml/tracking/"
  ],
  "choices": {},
  "language": "python"
};
