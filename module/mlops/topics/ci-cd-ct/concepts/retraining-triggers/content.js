export default {
  "id": "retraining-triggers",
  "topic": "CI/CD/CT",
  "title": "Retraining trigger policy",
  "curriculumConcept": "retraining triggers",
  "scenario": "Monitoring-driven training admission",
  "fundamentals": "Retraining may be periodic, drift-triggered or performance-triggered. Drift does not establish degradation, and missing labels require an explicit policy. Cooldowns reduce unnecessary cost.",
  "architecture": "Scheduled triggers and monitoring events feed a policy controller. It checks label availability for performance rules, then data volume and cooldown; accepted jobs still undergo independent training and release evaluation.",
  "example": "In the illustrative monitoring-driven training admission scenario, the baseline computation produces trigger: true; admitted: true; reasons: [\"Drift\"]. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "trigger = scheduled OR drift threshold breached OR labelled performance below floor; cooldown and minimum rows must also pass.",
  "code": "trigger = scheduled or drift > drift_limit or (score is not None and score < score_floor)\nif trigger and cooldown_elapsed and enough_data:\n    enqueue_training()",
  "failure": "The alternate scenario changes hoursSince. The calculated outcome becomes trigger: true; admitted: false; reasons: [\"Drift\"]. Shorten the elapsed time since the last run. Explain the difference between a positive trigger and an admitted job. Use separate alert and training policies, validate input data, prevent concurrent training and require candidate quality gates before promotion.",
  "production": "Use separate alert and training policies, validate input data, prevent concurrent training and require candidate quality gates before promotion.",
  "assessment": "Shorten the elapsed time since the last run. Explain the difference between a positive trigger and an admitted job. Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for retraining trigger policy; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning"
  ],
  "choices": {},
  "language": "python"
};
