export default {
  "id": "batch-inference",
  "topic": "Serving",
  "title": "Batch inference",
  "curriculumConcept": "batch",
  "scenario": "Nightly demand forecast",
  "fundamentals": "Batch inference processes a bounded snapshot asynchronously. Partition input by stable keys, pin model and feature versions, and commit predictions only after completeness checks.",
  "architecture": "Versioned input snapshot → partition manifest → worker pool → staged predictions → completeness gate → atomic published output. Record partition IDs and model digest in the output manifest.",
  "example": "In the illustrative nightly demand forecast scenario, the baseline computation produces elapsed: 180; cost: 0.4; partitions: 12. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "waves = ceil(partitions/workers); elapsed = waves × partition duration; cost = worker-hours × rate.",
  "code": "for partition in partitions:\n    predictions = model.predict(partition.features)\n    write_staging(partition.id, predictions)\ncommit_after_validation()",
  "failure": "The alternate scenario changes workers. The calculated outcome becomes elapsed: 360; cost: 0.4; partitions: 12. Reduce workers to 2. Explain why completion time doubles but active worker cost stays constant in the equal-duration model. Use idempotent partition keys and atomic output publication; skew and stragglers invalidate equal-duration assumptions.",
  "production": "Use idempotent partition keys and atomic output publication; skew and stragglers invalidate equal-duration assumptions.",
  "assessment": "Reduce workers to 2. Explain why completion time doubles but active worker cost stays constant in the equal-duration model. Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for batch inference; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning"
  ],
  "choices": {},
  "language": "python"
};
