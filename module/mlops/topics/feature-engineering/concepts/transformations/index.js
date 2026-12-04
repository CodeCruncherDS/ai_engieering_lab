const c={
  "id": "transformations",
  "topic": "Feature engineering",
  "title": "Feature transformations",
  "sections": [
    {
      "title": "Real-world problem and technical foundations",
      "text": "Delivery time prediction. Convert raw values into model inputs using encoding, scaling, aggregation and time-aware transformations. Fit learned transforms only on training data.",
      "animation": {
        "duration": 40,
        "nodes": [
          "Raw input",
          "Fit",
          "Transform",
          "Predict"
        ],
        "steps": [
          "Fit training statistics",
          "Persist transform parameters",
          "Apply same transform to inference",
          "Check feature parity"
        ]
      }
    },
    {
      "title": "Production implementation and failure handling",
      "text": "Persist fitted transforms with the model and validate training-serving parity.",
      "animation": {
        "duration": 35,
        "nodes": [
          "Raw input",
          "Fit",
          "Transform",
          "Predict"
        ],
        "steps": [
          "Fit training statistics",
          "Persist transform parameters",
          "Persist fitted transforms with the model and validate training-serving parity.",
          "Check feature parity"
        ]
      }
    },
    {
      "title": "Assessment",
      "text": "For the delivery time prediction scenario, identify the input contract, expected output, failure detection and recovery procedure. Explain the trade-offs in the implementation above."
    }
  ],
  "experiment": {
    "description": "Illustrative deterministic calculation: Standardized value for mean 50 and SD 10",
    "label": "Input value"
  },
  "references": [
    "https://scikit-learn.org/stable/modules/preprocessing.html"
  ]
};
c.experiment.calculate=v=>"Standardized value for mean 50 and SD 10: "+((v-50)/10).toFixed(2);
export default c;
