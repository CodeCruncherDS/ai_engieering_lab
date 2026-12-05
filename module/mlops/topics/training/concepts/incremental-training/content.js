export default {
  "id": "incremental-training",
  "topic": "Training",
  "title": "Incremental training",
  "curriculumConcept": "incremental",
  "scenario": "Adaptation to changing demand",
  "fundamentals": "Incremental training updates existing parameters using newly arriving examples, whereas full retraining fits a fresh model on a selected historical dataset. Only estimators designed for incremental updates provide valid partial-fit behavior. Fine-tuning, online learning and warm starts differ in which parameters, optimizer state and data are retained.",
  "architecture": "Persist the current model, optimizer state and data cursor; deduplicate incoming batches. Train on new data, optionally replay a bounded historical buffer, and evaluate both recent and historical distributions. Register the candidate only after quality gates. If old performance collapses, increase replay or retrain.",
  "example": "A one-parameter demand model faces a slope change from 2 to 3. Compare new-data-only adaptation, rehearsal using historical records, and full retraining from scratch. The interactive model actually updates the slope on ordered SGD batches and calculates both old and new MSE.",
  "math": "For scalar squared-error regression, ∂L/∂w = 2 mean[x(wx−y)]. Update w using SGD. Retention gap = historical MSE after adaptation minus historical MSE before adaptation. Replay changes the optimization distribution; it cannot guarantee retention.",
  "code": "from sklearn.linear_model import SGDRegressor\nmodel = SGDRegressor(random_state=42, learning_rate=\"constant\", eta0=0.01)\nmodel.partial_fit(X_initial, y_initial)\nfor X_batch, y_batch in stream:\n    model.partial_fit(X_batch, y_batch)\n    # Compare both historical and recent validation sets before promotion.",
  "failure": "New-data-only updates may overfit recent noise or forget older regimes. Persist batch identifiers and restore checkpoints on failure rather than repeating a committed update. The second animation compares replay-assisted adaptation against the new-data-only baseline.",
  "production": "Choose online versus micro-batch update based on label delay, drift severity and resource budget. Monitor distribution shifts, holdout quality and duplicate batch keys. Use replay buffers with privacy and retention limits. For major feature schema changes, retrain instead of forcing incompatible parameter reuse.",
  "assessment": "Q: Why is partial_fit not simply calling fit repeatedly? A: partial_fit preserves learned state for supported estimators. Exercise: increase new slope and compare retention loss across strategies; choose a policy that balances old and recent populations.",
  "experiment": "Choose incremental, replay or full retraining; edit old/new datasets, learning rate and epochs.",
  "references": [
    "https://scikit-learn.org/stable/glossary.html?highlight=accuracy",
    "https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.SGDRegressor.html"
  ],
  "choices": {
    "strategy": [
      "incremental",
      "replay",
      "full"
    ]
  },
  "language": "python"
};
