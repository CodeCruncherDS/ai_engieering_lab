export default {
  "id": "ab-testing",
  "topic": "Evaluation",
  "title": "Online A/B experiment",
  "curriculumConcept": "A/B testing",
  "scenario": "Randomized conversion experiment",
  "fundamentals": "Random assignment estimates the causal effect of serving a candidate rather than merely observing a metric difference. The unit of randomization must match the unit of analysis; repeated requests from the same user are not independent observations.",
  "architecture": "Assign users to stable cohorts, log exposure before outcome collection, wait for the predeclared sample and window, then compare conversion and guardrails. Use intention-to-treat and check sample-ratio mismatch.",
  "example": "In the illustrative randomized conversion experiment scenario, the baseline model computes difference: 0.015; lower: 0.005757; upper: 0.024243; adequate: true; promote: true. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Difference = pB − pA. The illustrative unpooled Wald 95% interval is difference ± 1.96 × sqrt(pA(1−pA)/nA+pB(1−pB)/nB). Do not use it for very small counts or extreme proportions.",
  "code": "from statsmodels.stats.proportion import confint_proportions_2indep\nlo, hi = confint_proportions_2indep(b_success, b_n, a_success, a_n, method=\"newcomb\")",
  "failure": "A candidate can increase conversion while violating latency or safety targets. The alternate scenario shrinks the sample; uncertainty widens and promotion should hold.",
  "production": "Pre-register minimum practical effect, guardrails and stopping rules. Repeated peeking inflates false positives; clustered outcomes require clustered inference.",
  "assessment": "Why can a positive point estimate fail a launch gate? Design a user-level experiment with delayed purchase attribution and a guardrail.",
  "experiment": "Edit the inputs for online a/b experiment; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.permutation_test.html",
    "https://www.statsmodels.org/stable/generated/statsmodels.stats.proportion.confint_proportions_2indep.html"
  ],
  "choices": {},
  "language": "python"
};
