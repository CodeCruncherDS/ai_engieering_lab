export default {
  "id": "early-stopping",
  "topic": "Training",
  "title": "Early stopping and model selection",
  "curriculumConcept": "early stopping",
  "scenario": "Neural network validation control",
  "fundamentals": "Early stopping monitors validation performance during training and terminates after insufficient improvement. It reduces compute and may regularize by avoiding overtraining. The monitor direction, patience, minimum improvement and warm-up must be explicit. Restoring the best weights is different from retaining the last weights.",
  "architecture": "After each epoch, evaluate on a fixed validation dataset and update a best-checkpoint pointer. Reset the non-improvement counter only when the configured improvement threshold is met. Stop once patience is exhausted; retain the selected checkpoint. The test set remains untouched until final selection.",
  "example": "A synthetic validation-loss trace decreases, then plateaus and rises while training loss continues to decrease. The simulator implements the patience rule, records every decision and selects the best observed checkpoint. The trace is supplied data, not the result of real neural-network training.",
  "math": "For loss minimization, improvement occurs if Lₜ < Lbest − δ. On improvement, badEpochs=0; otherwise increment. Stop when badEpochs ≥ patience after warm-up. Compute saved = planned epochs − executed epochs. The checkpoint selected using δ may differ from the numerically lowest observed loss.",
  "code": "best = float(\"inf\"); bad = 0\nfor epoch in range(max_epochs):\n    train_one_epoch()\n    val = validate()\n    if val < best - min_delta:\n        best, bad = val, 0\n        save_best_checkpoint()\n    else:\n        bad += 1\n        if bad >= patience:\n            break\nrestore_best_checkpoint()",
  "failure": "Noisy validation metrics can trigger premature stopping. Increase patience, use robust metrics or a predeclared smoothing policy; avoid tuning patience repeatedly on the test set. The second sequence shortens patience and shows an earlier stop and possibly a different retained checkpoint.",
  "production": "Log monitor values, improvement threshold, stopping reason and selected checkpoint. For distributed training, broadcast the same stopping decision to all ranks. Coordinate early stopping with learning-rate schedulers and trial pruning; use comparable validation frequency across configurations.",
  "assessment": "Q: Why restore the best checkpoint? A: The terminal epoch may have worse validation performance. Exercise: change min_delta and patience, then compare selected epoch and saved compute. Identify which dataset controls stopping.",
  "experiment": "Edit validation losses and the patience/minimum-improvement rule.",
  "references": [
    "https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.GradientBoostingRegressor.html",
    "https://docs.pytorch.org/docs/stable/distributed.checkpoint.html"
  ],
  "choices": {},
  "language": "python"
};
