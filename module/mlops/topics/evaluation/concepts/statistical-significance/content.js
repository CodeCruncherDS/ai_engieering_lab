export default {
  "id": "statistical-significance",
  "topic": "Evaluation",
  "title": "Statistical significance and exact randomization",
  "curriculumConcept": "statistical significance",
  "scenario": "Small independent experiment",
  "fundamentals": "A p-value is the probability under a specified null model of observing a statistic at least as extreme as the observed statistic. It is not the probability that the null hypothesis is true.",
  "architecture": "Use an independently randomized experiment with exchangeable outcomes under the null, compute observed mean difference, enumerate all assignments with fixed arm sizes, compare absolute differences.",
  "example": "In the illustrative small independent experiment scenario, the baseline model computes observed: 4; extreme: 2; partitions: 70; pValue: 0.028571; significant: true; practicallyLarge: true. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Exact two-sided randomization p = number of partitions with |difference| ≥ observed / choose(nA+nB,nA). This bounded lab uses up to eight observations per arm.",
  "code": "from scipy.stats import permutation_test\nimport numpy as np\nr = permutation_test((a,b), lambda x,y: np.mean(x)-np.mean(y), n_resamples=np.inf, alternative=\"two-sided\")",
  "failure": "When groups overlap, many assignments are at least as extreme as the observed one; the alternate case fails a significance threshold. A non-significant result is not proof of equality.",
  "production": "Predefine tests, effect sizes, power, stopping and multiple-comparison correction. Do not use independent permutations on paired or clustered samples.",
  "assessment": "Enumerate the exact assignments for two groups of two values. Explain the minimum attainable p-value and the distinction between statistical and practical significance.",
  "experiment": "Edit the inputs for statistical significance and exact randomization; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.permutation_test.html"
  ],
  "choices": {},
  "language": "python"
};
