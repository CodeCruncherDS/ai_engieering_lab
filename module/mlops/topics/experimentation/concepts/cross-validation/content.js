export default {
  "id": "cross-validation",
  "topic": "Experimentation",
  "title": "Cross-validation and temporal evaluation",
  "curriculumConcept": "cross-validation",
  "scenario": "Demand forecast evaluation",
  "fundamentals": "Cross-validation partitions observations into train and validation subsets and repeats model fitting. K-fold assumes sufficiently exchangeable observations; grouped splits prevent the same customer or patient from appearing on both sides. For temporal data use forward-chaining splits, with optional gaps to separate label windows. Fit preprocessing inside each fold, not before splitting.",
  "architecture": "A splitter produces index sets, a fresh estimator is fitted on each training subset, and held-out metrics are aggregated. Hyperparameter selection uses an inner loop; an outer loop estimates the selected procedure. Keep a final test set for the deployment decision. Choose fold sizes based on data volume, class balance and dependence.",
  "example": "A sequence of observations changes slope over time. Compare contiguous K-fold against forward-chaining validation. The lab fits a least-squares slope independently in each fold; the split visualization reveals which folds use later data to predict earlier periods.",
  "math": "For no-intercept least squares, w = Σxy/Σx². Fold MSE = Σ(w x−y)²/n. Report both mean fold MSE and pooled observation-weighted MSE; they differ when folds have different sizes. Forward chaining requires max(train time) < min(validation time).",
  "code": "from sklearn.model_selection import TimeSeriesSplit, cross_val_score\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Ridge\ncv = TimeSeriesSplit(n_splits=4, gap=1)\npipe = make_pipeline(StandardScaler(), Ridge())\nscores = -cross_val_score(pipe, X, y, cv=cv, scoring=\"neg_mean_squared_error\")",
  "failure": "Random or ordinary K-fold can expose future demand or duplicate entities during training. The alternate sequence changes to K-fold and explicitly counts temporal violations. A gap must cover feature availability and target windows, not merely one arbitrary timestamp.",
  "production": "Use grouped and stratified splitters only where compatible with the data. Store row IDs and cutoff timestamps for audit. Refit on eligible training data after selection; assess uncertainty, subgroup results and changes over time. Time-series folds overlap, so standard independence-based confidence intervals can be misleading.",
  "assessment": "Q: Does K-fold always estimate production accuracy? A: No; dependence and future availability matter. Exercise: change split strategy and explain differences between fold-average and pooled error. Identify where preprocessing is fitted.",
  "experiment": "Change observations, number of folds, split strategy and temporal gap. Inspect training and validation membership.",
  "references": [
    "https://scikit-learn.org/stable/modules/cross_validation",
    "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html"
  ],
  "choices": {
    "strategy": [
      "forward",
      "kfold"
    ]
  },
  "language": "python"
};
