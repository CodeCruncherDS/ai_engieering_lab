const c={
  "id": "selection",
  "topic": "Feature engineering",
  "title": "Feature selection",
  "sections": [
    {
      "title": "Real-world problem and technical foundations",
      "text": "Customer churn. Select features using filters, wrappers or embedded regularization. Evaluate selection inside cross-validation to prevent optimistic estimates.",
      "animation": {
        "duration": 40,
        "nodes": [
          "Features",
          "CV fold",
          "Selector",
          "Model"
        ],
        "steps": [
          "Partition training folds",
          "Fit selector inside fold",
          "Train with selected features",
          "Evaluate held-out fold"
        ]
      }
    },
    {
      "title": "Production implementation and failure handling",
      "text": "Consider feature acquisition cost, stability, correlated predictors and fairness; validate on future data.",
      "animation": {
        "duration": 35,
        "nodes": [
          "Features",
          "CV fold",
          "Selector",
          "Model"
        ],
        "steps": [
          "Partition training folds",
          "Fit selector inside fold",
          "Consider feature acquisition cost, stability, correlated predictors and fairness; validate on future data.",
          "Evaluate held-out fold"
        ]
      }
    },
    {
      "title": "Assessment",
      "text": "For the customer churn scenario, identify the input contract, expected output, failure detection and recovery procedure. Explain the trade-offs in the implementation above."
    }
  ],
  "experiment": {
    "description": "Illustrative deterministic calculation: Retained features out of 100",
    "label": "Retained features (%)"
  },
  "references": [
    "https://scikit-learn.org/stable/modules/feature_selection.html"
  ]
};
c.experiment.calculate=v=>"Retained features out of 100: "+(v*1).toFixed(2);
export default c;
