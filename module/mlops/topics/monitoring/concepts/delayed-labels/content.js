export default {
  "id": "delayed-labels",
  "topic": "Monitoring",
  "title": "Delayed ground-truth labels",
  "curriculumConcept": "delayed labels",
  "scenario": "Chargeback outcome evaluation",
  "fundamentals": "Prediction events and outcome labels arrive at different times. Evaluate only observations with labels available by the as-of cutoff and explicitly report coverage. Unlabelled examples are not negatives.",
  "architecture": "Store immutable prediction events with request IDs, attach ground truth when available, and evaluate an event-time cohort using an as-of filter to exclude labels not yet observable.",
  "example": "In the illustrative chargeback outcome evaluation scenario, the baseline computation produces eligible: 4; labelled: 2; coverage: 0.5; accuracy: 0.5. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "Coverage = available labels / eligible predictions; measured accuracy = correct labelled predictions / available labels.",
  "code": "mature = predictions.merge(labels, on=\"request_id\")\nmature = mature[mature.label_available_at <= as_of]\naccuracy = (mature.prediction == mature.label).mean()",
  "failure": "The alternate scenario changes asOf. The calculated outcome becomes eligible: 4; labelled: 4; coverage: 1; accuracy: 0.75. Advance the cutoff. Explain why label coverage and accuracy can change even when the model is unchanged. Use event-time joins, watermark and maturity policies, version label definitions and quantify selection bias. Recompute mature windows when labels arrive.",
  "production": "Use event-time joins, watermark and maturity policies, version label definitions and quantify selection bias. Recompute mature windows when labels arrive.",
  "assessment": "Advance the cutoff. Explain why label coverage and accuracy can change even when the model is unchanged. Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for delayed ground-truth labels; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning"
  ],
  "choices": {},
  "language": "python"
};
