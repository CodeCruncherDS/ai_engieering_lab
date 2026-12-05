export default {
  "id": "aiops",
  "topic": "Emerging",
  "title": "AIOps anomaly scoring and correlation",
  "curriculumConcept": "AIOps",
  "scenario": "Inference anomaly triage",
  "fundamentals": "AIOps uses statistical and ML methods to assist event triage, correlation and anomaly detection. An anomaly score is not a verified root cause.",
  "architecture": "Establish a baseline in comparable units, compute standardized deviations, rank anomalous signals and provide evidence for operator review.",
  "example": "A pre-normalized baseline [10,11,9,10,10] has mean 10 and standard deviation about 0.632. Values 12, 18 and 15 exceed a three-sigma cutoff. A ten-sigma threshold keeps only the strongest deviation, demonstrating the alert-sensitivity trade-off. This is synthetic instructional data.",
  "math": "z = (x − mean) / population standard deviation; flag when |z| ≥ threshold. Signals here are assumed pre-normalized into comparable units.",
  "code": "z = (value - baseline_mean) / baseline_std\nflag = abs(z) >= threshold",
  "failure": "A higher threshold misses smaller deviations. A constant baseline makes this score undefined and requires an alternate detector.",
  "production": "Maintain per-signal baselines in real systems, account for seasonality and correlated events, and validate precision and false-alert rate. Never execute arbitrary model-generated commands.",
  "assessment": "How would you distinguish a common upstream cause from coincident anomalous metrics?",
  "experiment": "Change the parameters of aiops anomaly scoring and correlation and compare the computed outcomes. No external infrastructure is contacted.",
  "references": [
    "https://sre.google/sre-book/addressing-cascading-failures/",
    "https://docs.cloud.google.com/architecture/framework/perspectives/ai-ml/reliability"
  ],
  "choices": {},
  "language": "python"
};
