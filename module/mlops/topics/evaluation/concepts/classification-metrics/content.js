export default {
  "id": "classification-metrics",
  "topic": "Evaluation",
  "title": "Classification metrics and thresholds",
  "curriculumConcept": "classification metrics",
  "scenario": "Imbalanced claims classification",
  "fundamentals": "A classifier score becomes a decision only after a threshold is selected. Confusion-matrix counts expose false positives and false negatives; accuracy alone can conceal minority-class failure.",
  "architecture": "Collect binary labels and scores from a pinned evaluation set, threshold each score, count TP/FP/TN/FN, derive per-class metrics and choose a threshold based on the cost of errors.",
  "example": "In the illustrative imbalanced claims classification scenario, the baseline model computes tp: 3; tn: 2; fp: 2; fn: 1; accuracy: 0.625; precision: 0.6; recall: 0.75; f1: 0.666667; cost: 14. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Precision=TP/(TP+FP), recall=TP/(TP+FN), F1=2TP/(2TP+FP+FN). Undefined denominators are reported as null. Cost=FP×costFP+FN×costFN.",
  "code": "from sklearn.metrics import confusion_matrix, precision_score, recall_score\ny_hat = (scores >= threshold).astype(int)\nprint(confusion_matrix(y, y_hat, labels=[0, 1]))",
  "failure": "Raising the threshold reduces predicted positives; some false positives disappear but more true positives may be missed. The preferred threshold depends on the cost ratio and operating constraints.",
  "production": "Evaluate PR curves, support per class, calibration and cohort-specific costs. Choose thresholds on validation data, not the final test split.",
  "assessment": "Change the threshold and compare recall against cost. Why would all-negative predictions look accurate in a rare-event dataset?",
  "experiment": "Edit the inputs for classification metrics and thresholds; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://scikit-learn.org/stable/modules/model_evaluation.html"
  ],
  "choices": {},
  "language": "python"
};
