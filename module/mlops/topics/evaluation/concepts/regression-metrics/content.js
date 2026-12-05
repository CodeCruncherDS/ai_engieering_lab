export default {
  "id": "regression-metrics",
  "topic": "Evaluation",
  "title": "Regression error and goodness of fit",
  "curriculumConcept": "regression metrics",
  "scenario": "Demand forecasting residuals",
  "fundamentals": "Regression metrics quantify residuals in different ways. MAE has linear penalty, RMSE emphasizes large errors, and R² compares squared error to the mean-label baseline. Negative R² is possible.",
  "architecture": "Align forecasts with realized demand by item and timestamp, compute residuals, aggregate errors, and inspect outliers and segments. Evaluate bias separately from absolute error.",
  "example": "In the illustrative demand forecasting residuals scenario, the baseline model computes mae: 1.5; rmse: 1.581139; bias: 0; r2: 0.98. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "MAE=mean(|y−ŷ|), RMSE=sqrt(mean((y−ŷ)²)), R²=1−SSE/SST. R² is undefined when all labels are equal; this lab returns null rather than coercing it.",
  "code": "from sklearn.metrics import mean_absolute_error, root_mean_squared_error, r2_score\nprint(mean_absolute_error(y, pred), root_mean_squared_error(y, pred), r2_score(y, pred, force_finite=False))",
  "failure": "The alternate prediction introduces a large outlier. RMSE grows faster than MAE. Do not hide the failure by averaging across unrelated demand scales.",
  "production": "Evaluate forecast horizon, weighted business errors, seasonal baselines and intervals. MAPE is unstable near zero; report denominator policy explicitly.",
  "assessment": "Compare MAE, RMSE, bias and R² after introducing an extreme miss. What metric should guide inventory shortage decisions?",
  "experiment": "Edit the inputs for regression error and goodness of fit; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://scikit-learn.org/stable/modules/model_evaluation.html"
  ],
  "choices": {},
  "language": "python"
};
