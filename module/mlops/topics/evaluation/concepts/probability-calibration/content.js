export default {
  "id": "probability-calibration",
  "topic": "Evaluation",
  "title": "Probability calibration",
  "curriculumConcept": "calibration",
  "scenario": "Credit-risk probability estimation",
  "fundamentals": "A calibrated binary score of 0.7 means roughly 70% positive outcomes among comparable predictions near that score. Discrimination and calibration are different: ranking can be good even when probabilities are overconfident.",
  "architecture": "Use a disjoint calibration split, fit a calibration transform if needed, compute a reliability diagram on independent outcomes, inspect bin support and Brier score.",
  "example": "In the illustrative credit-risk probability estimation scenario, the baseline model computes ece: 0.1625; brier: 0.22625; occupiedBins: 4. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Brier=mean((score−label)²). ECE=Σ(n_bin/N)×|mean score−observed rate|. ECE depends on bin choices and is not a universal ground truth.",
  "code": "from sklearn.calibration import calibration_curve\nfrom sklearn.metrics import brier_score_loss\nfraction_positive, mean_predicted = calibration_curve(y, prob, n_bins=5)\nprint(brier_score_loss(y, prob))",
  "failure": "The alternate probabilities push scores toward extremes without changing ranking. Overconfidence increases Brier loss and can worsen calibration; sparse bins produce noisy estimates.",
  "production": "Use independent calibration data, track reliability by cohort and avoid fitting calibration on the final test split. Reassess under prior shift.",
  "assessment": "Can AUC remain unchanged while Brier score worsens? Compare the reliability bins, then design a calibration validation strategy.",
  "experiment": "Edit the inputs for probability calibration; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://scikit-learn.org/stable/modules/calibration.html"
  ],
  "choices": {},
  "language": "python"
};
