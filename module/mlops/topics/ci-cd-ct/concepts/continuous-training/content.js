export default {
  "id": "continuous-training",
  "topic": "CI/CD/CT",
  "title": "Continuous training",
  "curriculumConcept": "training",
  "scenario": "Fresh fraud labels candidate training",
  "fundamentals": "CT automates candidate generation when sufficient fresh, validated data arrive. A training trigger is not a production deployment decision; the candidate still requires independent evaluation.",
  "architecture": "The trigger controller validates freshness and data quality, deduplicates triggers, pins a training snapshot and submits a candidate for independent evaluation. Serving remains on the champion until separately approved.",
  "example": "In the illustrative fresh fraud labels candidate training scenario, the baseline computation produces admitted: true; eligible: true; score: 0.86. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "admission = trigger AND row count ≥ minimum AND quality pass AND not duplicate; candidate quality compared with champion.",
  "code": "if trigger and dataset_valid and fresh_rows >= minimum:\n    candidate = train(snapshot)\n    evaluate(candidate)",
  "failure": "The alternate scenario changes freshRows. The calculated outcome becomes admitted: false; eligible: false; score: null. Reduce fresh rows below minimum. Why should the workflow reject even if the candidate score supplied to the simulation is high? Separate training service identity, freeze dataset versions and guard against overlapping runs. Persist processed trigger IDs.",
  "production": "Separate training service identity, freeze dataset versions and guard against overlapping runs. Persist processed trigger IDs.",
  "assessment": "Reduce fresh rows below minimum. Why should the workflow reject even if the candidate score supplied to the simulation is high? Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for continuous training; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning"
  ],
  "choices": {},
  "language": "python"
};
