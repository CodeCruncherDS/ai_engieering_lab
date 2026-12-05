export default {
  "id": "data-drift",
  "topic": "Monitoring",
  "title": "Feature distribution drift",
  "curriculumConcept": "data drift",
  "scenario": "Transaction amount shift",
  "fundamentals": "Data drift is a change in the marginal or joint distribution of input features P(X). It can result from seasonality, collection changes or population shifts without necessarily degrading predictions. Compare like-for-like cohorts and fixed reference bins.",
  "architecture": "A monitoring job computes aligned reference/current histograms from the same feature definition and cohort, calculates distribution distance and emits per-bin contributions for diagnosis.",
  "example": "In the illustrative transaction amount shift scenario, the baseline computation produces totalVariation: 0.3; alert: true. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "Total variation = 0.5 × sum(|reference probability − current probability|). Range [0,1].",
  "code": "ref = np.histogram(reference, bins=edges)[0]\ncur = np.histogram(current, bins=edges)[0]\ntv = 0.5 * np.abs(ref/ref.sum() - cur/cur.sum()).sum()",
  "failure": "The alternate scenario changes current. The calculated outcome becomes totalVariation: 0.05; alert: false. Replace the current histogram with a near-reference distribution. Which bins account for the largest change, and what would a marginal test miss? Freeze reference bin boundaries, include missing and overflow buckets, segment by source and investigate data quality before retraining. A univariate test cannot detect every multivariate shift.",
  "production": "Freeze reference bin boundaries, include missing and overflow buckets, segment by source and investigate data quality before retraining. A univariate test cannot detect every multivariate shift.",
  "assessment": "Replace the current histogram with a near-reference distribution. Which bins account for the largest change, and what would a marginal test miss? Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for feature distribution drift; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://docs.scipy.org/doc/scipy/reference/stats.html"
  ],
  "choices": {},
  "language": "python"
};
