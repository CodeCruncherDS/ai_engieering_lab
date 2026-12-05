export default {
  "id": "kolmogorov-smirnov",
  "topic": "Monitoring",
  "title": "Two-sample Kolmogorov–Smirnov statistic",
  "curriculumConcept": "KS test",
  "scenario": "Latency distribution comparison",
  "fundamentals": "The two-sample KS statistic is the maximum vertical gap between empirical cumulative distribution functions. It detects distribution differences beyond the mean. For significance, assumptions include independent samples and an appropriate treatment of ties.",
  "architecture": "Sort the union of the two samples, compute both empirical CDFs at every distinct value, and identify the largest gap. The effect-size threshold in the lab is separate from a significance test.",
  "example": "In the illustrative latency distribution comparison scenario, the baseline computation produces statistic: 0.666667; alert: true; sampleSizes: [6, 6]. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "D = max_x |F_n(x) − G_m(x)|. This experiment computes D exactly and uses a user-supplied effect-size threshold, not a p-value.",
  "code": "from scipy.stats import ks_2samp\nresult = ks_2samp(reference, current)\nprint(result.statistic, result.pvalue)",
  "failure": "The alternate scenario changes current. The calculated outcome becomes statistic: 0; alert: false; sampleSizes: [6, 6]. Use identical samples to obtain D=0. Explain why reporting D alone is not equivalent to reporting a p-value. Use a valid statistical test implementation for inference, account for multiple testing and serial dependence; large samples can detect negligible differences.",
  "production": "Use a valid statistical test implementation for inference, account for multiple testing and serial dependence; large samples can detect negligible differences.",
  "assessment": "Use identical samples to obtain D=0. Explain why reporting D alone is not equivalent to reporting a p-value. Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for two-sample kolmogorov–smirnov statistic; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.ks_2samp.html"
  ],
  "choices": {},
  "language": "python"
};
