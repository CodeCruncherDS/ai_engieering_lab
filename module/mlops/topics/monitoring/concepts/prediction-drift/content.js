export default {
  "id": "prediction-drift",
  "topic": "Monitoring",
  "title": "Prediction drift",
  "curriculumConcept": "prediction drift",
  "scenario": "Classifier score distribution",
  "fundamentals": "Prediction drift is a change in distribution P(f(X)) or predicted classes. It may signal input or model changes; without labels it cannot establish loss of accuracy.",
  "architecture": "Record model score, threshold and version for each eligible request. Aggregate scores and positive decisions by fixed cohort and time window, then join matured labels separately.",
  "example": "In the illustrative classifier score distribution scenario, the baseline computation produces meanShift: 0.3; positiveRateShift: 0.4; alert: true. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "Mean score shift = |mean(current) − mean(reference)|; positive-rate shift uses a fixed decision threshold.",
  "code": "positive_rate = (scores >= threshold).mean()\nmean_score = scores.mean()",
  "failure": "The alternate scenario changes current. The calculated outcome becomes meanShift: 0.02; positiveRateShift: 0; alert: false. Change current scores while leaving the decision threshold fixed. Compare mean and positive-rate changes; does either prove accuracy loss? Track model and threshold versions, calibrated score histograms and cohort-specific distributions; investigate label-based metrics when available.",
  "production": "Track model and threshold versions, calibrated score histograms and cohort-specific distributions; investigate label-based metrics when available.",
  "assessment": "Change current scores while leaving the decision threshold fixed. Compare mean and positive-rate changes; does either prove accuracy loss? Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for prediction drift; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://docs.scipy.org/doc/scipy/reference/stats.html"
  ],
  "choices": {},
  "language": "python"
};
