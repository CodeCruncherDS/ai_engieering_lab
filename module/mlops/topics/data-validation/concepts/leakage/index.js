const c={
  "id": "leakage",
  "topic": "Data validation",
  "title": "Data leakage",
  "sections": [
    {
      "title": "Real-world problem and technical foundations",
      "text": "Credit default prediction. Split by prediction time and fit preprocessing on training data only. Exclude features unavailable at decision time, including post-outcome collections activity.",
      "animation": {
        "duration": 40,
        "nodes": [
          "Historical data",
          "Time cutoff",
          "Features",
          "Validation"
        ],
        "steps": [
          "Set loan decision timestamp",
          "Exclude future observations",
          "Fit transforms on training partition",
          "Evaluate on later loans"
        ]
      }
    },
    {
      "title": "Production implementation and failure handling",
      "text": "Audit feature availability timestamps and entity overlap; use temporal validation and group splits.",
      "animation": {
        "duration": 35,
        "nodes": [
          "Historical data",
          "Time cutoff",
          "Features",
          "Validation"
        ],
        "steps": [
          "Set loan decision timestamp",
          "Exclude future observations",
          "Audit feature availability timestamps and entity overlap; use temporal validation and group splits.",
          "Evaluate on later loans"
        ]
      }
    },
    {
      "title": "Assessment",
      "text": "For the credit default prediction scenario, identify the input contract, expected output, failure detection and recovery procedure. Explain the trade-offs in the implementation above."
    }
  ],
  "experiment": {
    "description": "Illustrative deterministic calculation: Contaminated rows out of 10000",
    "label": "Leaked rows (%)"
  },
  "references": [
    "https://scikit-learn.org/stable/common_pitfalls.html"
  ]
};
c.experiment.calculate=v=>"Contaminated rows out of 10000: "+(v*100).toFixed(2);
export default c;
