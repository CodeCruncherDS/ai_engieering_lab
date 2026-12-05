export default {
  "id": "offline-online-evaluation",
  "topic": "Evaluation",
  "title": "Offline versus online evaluation",
  "curriculumConcept": "offline and online",
  "scenario": "Fraud detection candidate",
  "fundamentals": "Offline evaluation uses historical labels under a defined sampling and feature-availability policy. Online evaluation measures behavior under real traffic, including latency, intervention effects and distribution shift. Offline superiority is not sufficient for rollout.",
  "architecture": "Freeze evaluation data and model version, measure paired offline outcomes, run a controlled online cohort, aggregate version-tagged request counts and business outcomes, gate release on both evidence types.",
  "example": "In the illustrative fraud detection candidate scenario, the baseline model computes offlineDelta: 0.04; onlineError: 0.006; eligible: true. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Offline delta = candidate score − baseline score; online bad fraction = bad / requests; require minimum labeled and traffic evidence plus operational guardrails.",
  "code": "assert offline_candidate >= offline_baseline + min_delta\nassert online_requests >= min_requests\nassert online_errors / online_requests <= max_error",
  "failure": "The alternate case has the same offline gain but excess online errors. The gate blocks because serving health is independent of held-out predictive performance.",
  "production": "Use identical label definitions, temporal splits, delayed outcomes and cohort attribution. Compare operational metrics on the same workload and do not aggregate across versions.",
  "assessment": "Explain why historical precision may not predict online fraud savings. Which additional online evidence would change the release decision?",
  "experiment": "Edit the inputs for offline versus online evaluation; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://scikit-learn.org/stable/modules/model_evaluation.html",
    "https://sre.google/workbook/canarying-releases/"
  ],
  "choices": {},
  "language": "python"
};
