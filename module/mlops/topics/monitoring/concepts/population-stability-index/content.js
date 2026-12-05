export default {
  "id": "population-stability-index",
  "topic": "Monitoring",
  "title": "Population Stability Index",
  "curriculumConcept": "PSI",
  "scenario": "Credit score bucket monitoring",
  "fundamentals": "PSI compares proportions in fixed, aligned bins. It is a symmetric divergence equal to the sum of two directional KL divergences for strictly positive probabilities. It is descriptive, not a universally calibrated significance test.",
  "architecture": "Define reference bins once, count reference and current events, apply documented pseudocount smoothing, normalize independently and sum each bin contribution.",
  "example": "In the illustrative credit score bucket monitoring scenario, the baseline computation produces psi: 0.697149; alert: true. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "PSI = sum((q−p) × ln(q/p)). Add the same positive pseudocount to each bin before normalizing to handle zeros.",
  "code": "p = (ref + epsilon) / (ref + epsilon).sum()\nq = (cur + epsilon) / (cur + epsilon).sum()\npsi = ((q-p) * np.log(q/p)).sum()",
  "failure": "The alternate scenario changes current. The calculated outcome becomes psi: 0; alert: false. Set current counts equal to reference counts; verify zero PSI. Explain why smoothing changes PSI with sparse or empty bins. Choose bins from reference data; document smoothing, sample size and threshold calibration. Do not use universal 0.1/0.25 rules as proof of model failure.",
  "production": "Choose bins from reference data; document smoothing, sample size and threshold calibration. Do not use universal 0.1/0.25 rules as proof of model failure.",
  "assessment": "Set current counts equal to reference counts; verify zero PSI. Explain why smoothing changes PSI with sparse or empty bins. Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for population stability index; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://docs.scipy.org/doc/scipy/reference/stats.html"
  ],
  "choices": {},
  "language": "python"
};
