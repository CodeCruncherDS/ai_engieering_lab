export default {
  "id": "performance-degradation",
  "topic": "Monitoring",
  "title": "Rolling model performance",
  "curriculumConcept": "performance degradation",
  "scenario": "Fraud classification deterioration",
  "fundamentals": "Track labelled predictive performance over comparable windows, not only score distributions. Confusion matrix metrics reveal class imbalance and error-type trade-offs.",
  "architecture": "Maintain labelled confusion counts by fixed model/threshold/cohort windows, derive precision/recall/F1, and apply a minimum recall policy. Preserve null for undefined metrics.",
  "example": "In the illustrative fraud classification deterioration scenario, the baseline computation produces latestRecall: 0.5556; latestF1: 0.5556; alert: true; insufficientLabels: false. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "Accuracy=(TP+TN)/N; precision=TP/(TP+FP); recall=TP/(TP+FN); F1=2TP/(2TP+FP+FN). Undefined ratios are null.",
  "code": "from sklearn.metrics import confusion_matrix, precision_score, recall_score\ncm = confusion_matrix(y_true, y_pred, labels=[0,1])",
  "failure": "The alternate scenario changes windows. The calculated outcome becomes latestRecall: 0.9333; latestF1: 0.9333; alert: false; insufficientLabels: false. Compare the deteriorating and recovering confusion matrices. Which error count drives recall, and why might accuracy obscure it? Use fixed threshold/version, sufficient class support and cohort metrics. Label delays, changed operating policy and selection bias can distort measured performance.",
  "production": "Use fixed threshold/version, sufficient class support and cohort metrics. Label delays, changed operating policy and selection bias can distort measured performance.",
  "assessment": "Compare the deteriorating and recovering confusion matrices. Which error count drives recall, and why might accuracy obscure it? Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for rolling model performance; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://scikit-learn.org/stable/modules/model_evaluation.html"
  ],
  "choices": {},
  "language": "python"
};
