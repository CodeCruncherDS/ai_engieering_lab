export default {
  "id": "champion-challenger",
  "topic": "Deployment",
  "title": "Champion–challenger evaluation",
  "curriculumConcept": "champion-challenger",
  "scenario": "Paired classification evaluation",
  "fundamentals": "Compare both models on the same independent labelled examples. McNemar tests paired disagreement rather than treating the two accuracies as independent samples.",
  "architecture": "Freeze the holdout and threshold, run both versions on each example, construct paired correctness outcomes, evaluate the exact discordance test and apply a minimum practical effect gate.",
  "example": "In the illustrative paired classification evaluation scenario, the baseline computation produces championOnly: 0; candidateOnly: 7; pValue: 0.015625; gain: 0.7; eligible: true. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "Exact two-sided McNemar p = min(1, 2×BinomialCDF(min(b,c); b+c, 0.5)), where b and c are discordant correctness counts.",
  "code": "from scipy.stats import binomtest\np = binomtest(min(b, c), b+c, 0.5).pvalue if b+c else 1.0",
  "failure": "The alternate scenario changes candidateCorrect. The calculated outcome becomes championOnly: 1; candidateOnly: 2; pValue: 1; gain: 0.1; eligible: false. Compare discordant counts and p-values. Explain why accuracy differences from different test datasets cannot be used in the same paired test. Predefine primary metrics, cohort and minimum effect; correct for multiple comparisons when required. Small discordant counts imply limited power.",
  "production": "Predefine primary metrics, cohort and minimum effect; correct for multiple comparisons when required. Small discordant counts imply limited power.",
  "assessment": "Compare discordant counts and p-values. Explain why accuracy differences from different test datasets cannot be used in the same paired test. Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for champion–challenger evaluation; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://docs.scipy.org/doc/scipy/reference/stats.html"
  ],
  "choices": {},
  "language": "python"
};
