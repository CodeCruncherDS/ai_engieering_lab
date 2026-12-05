export default {
  "id": "hyperparameters",
  "topic": "Experimentation",
  "title": "Hyperparameter optimization",
  "curriculumConcept": "hyperparameters",
  "scenario": "Fraud classifier tuning",
  "fundamentals": "Hyperparameters control a learning algorithm or architecture, unlike parameters learned from data. Grid search exhausts a finite Cartesian space; random search samples configurations under a fixed budget; Bayesian optimization fits a surrogate to past evaluations and uses an acquisition rule to balance exploration and exploitation. Conditional spaces and expensive trials favor adaptive or resource-aware search.",
  "architecture": "A trial scheduler receives a candidate configuration, trains it on a fixed split, evaluates it and records the result. The search policy uses only completed validation results. Early stopping or successive halving can reduce cost when intermediate metrics are informative. Reserve an untouched test set or use nested CV to estimate post-selection performance.",
  "example": "An illustrative two-dimensional response surface represents validation loss over learning rate and regularization. Search an explicit grid, sample it without replacement, or select a point via Gaussian-process upper/lower confidence bound logic. This is a synthetic objective, not actual fraud classifier training; use the plot to see explored versus untested configurations.",
  "math": "For a GP prior with RBF covariance k(a,b)=exp(−||a−b||²/(2ℓ²)), posterior mean μ*=k*ᵀ(K+σ²I)⁻¹y and variance s²=k**−k*ᵀ(K+σ²I)⁻¹k*. Minimize acquisition μ*−βs. Grid cost = ∏ cardinalities; budget counts evaluated points, not the entire space. Lower loss is better in this lab.",
  "code": "from sklearn.model_selection import RandomizedSearchCV, StratifiedKFold\nfrom sklearn.linear_model import LogisticRegression\ncv = StratifiedKFold(5, shuffle=True, random_state=42)\nsearch = RandomizedSearchCV(LogisticRegression(max_iter=1000),\n    {\"C\": [0.01, 0.1, 1, 10, 100]}, n_iter=4, cv=cv,\n    scoring=\"average_precision\", random_state=42)\nsearch.fit(X_train, y_train)\n# Evaluate search.best_estimator_ once on a separate test set.",
  "failure": "Tuning on the test set leaks feedback and makes the reported result optimistic. Unbounded parallel trials may exhaust GPU memory or overload the artifact store. The second sequence uses GP-guided candidate selection; its surrogate is uncertain and can miss sharp optima under a small budget.",
  "production": "Use budgets on wall time, trial count and spend, separate the objective from guardrail metrics, and record all failed trials. Account for stochastic variance by repeat trials. Prefer log-scale sampling for positive parameters spanning orders of magnitude. Save search space, random seed and evaluation protocol; isolate concurrent trial artifacts.",
  "assessment": "Q: Why can random search outperform a coarse grid? A: It spends fewer repeated trials on dimensions that matter less. Exercise: run each strategy with identical budget and seed, compare regret, then increase budget. Explain why the optimal synthetic point does not establish real classifier quality.",
  "experiment": "Select grid, random or GP-LCB, vary trial budget, seed and exploration weight. The synthetic response surface is fixed.",
  "references": [
    "https://scikit-learn.org/stable/modules/grid_search",
    "https://scikit-learn.org/stable/modules/gaussian_process.html"
  ],
  "choices": {
    "strategy": [
      "grid",
      "random",
      "bayesian"
    ]
  },
  "language": "python"
};
