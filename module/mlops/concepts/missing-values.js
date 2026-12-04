const c={
  "id": "missing-values",
  "topic": "Data validation",
  "title": "Missing values",
  "sections": [
    {
      "title": "Real-world problem and technical foundations",
      "text": "Hospital appointment forecasting. Distinguish missing completely at random, missing at random and informative missingness. Fit imputation statistics on training data; preserve missingness indicators when justified.",
      "animation": {
        "duration": 40,
        "nodes": [
          "Raw rows",
          "Missingness",
          "Imputer",
          "Model"
        ],
        "steps": [
          "Profile missing values",
          "Fit training median",
          "Transform held-out rows",
          "Monitor missingness changes"
        ]
      }
    },
    {
      "title": "Production implementation and failure handling",
      "text": "Monitor missingness by source and segment; avoid imputing labels or treating zero as missing without a contract.",
      "animation": {
        "duration": 35,
        "nodes": [
          "Raw rows",
          "Missingness",
          "Imputer",
          "Model"
        ],
        "steps": [
          "Profile missing values",
          "Fit training median",
          "Monitor missingness by source and segment; avoid imputing labels or treating zero as missing without a contract.",
          "Monitor missingness changes"
        ]
      }
    },
    {
      "title": "Assessment",
      "text": "For the hospital appointment forecasting scenario, identify the input contract, expected output, failure detection and recovery procedure. Explain the trade-offs in the implementation above."
    }
  ],
  "experiment": {
    "description": "Illustrative deterministic calculation: Rows requiring handling out of 10000",
    "label": "Missing rows (%)"
  },
  "references": [
    "https://scikit-learn.org/stable/modules/impute.html"
  ]
};
c.experiment.calculate=v=>"Rows requiring handling out of 10000: "+(v*100).toFixed(2);
export default c;
