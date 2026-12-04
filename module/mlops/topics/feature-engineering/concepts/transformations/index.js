const c={
  "id": "transformations",
  "topic": "Feature engineering",
  "title": "Transformations",
  "sections": [
    {
      "title": "Fundamentals",
      "text": "Feature transformations include scaling, encoding, aggregation and nonlinear transforms. Persist fitted parameters and apply the same implementation at serving time."
    },
    {
      "title": "Real-world example: Delivery ETA",
      "text": "Distance values are standardized using training mean 50 and standard deviation 10; never refit from live requests.",
      "animation": {
        "duration": 40,
        "nodes": [
          "Fit statistics on training data",
          "Persist mean and variance",
          "Transform incoming feature",
          "Check serving parity"
        ],
        "steps": [
          "Fit statistics on training data",
          "Persist mean and variance",
          "Transform incoming feature",
          "Check serving parity"
        ],
        "kind": "transformations"
      }
    },
    {
      "title": "Mathematics and measurement",
      "text": "z = (x − μ)/σ. Zero variance requires explicit handling."
    },
    {
      "title": "Implementation example",
      "text": "from sklearn.preprocessing import StandardScaler\ns = StandardScaler().fit([[40],[50],[60]])\nprint(s.transform([[70]]))"
    },
    {
      "title": "Production failures and mitigation",
      "text": "Unknown categories and unit changes can break parity. Use a pipeline and input contract.",
      "animation": {
        "duration": 35,
        "nodes": [
          "Fit statistics on training data",
          "Persist mean and variance",
          "Detect and isolate",
          "Recover safely"
        ],
        "steps": [
          "Fit statistics on training data",
          "Persist mean and variance",
          "Unknown categories and unit changes can break parity. Use a pipeline and input contract.",
          "Verify output and resume only after validation"
        ],
        "kind": "transformations"
      }
    },
    {
      "title": "Assessment",
      "text": "Explain the correctness invariant in this scenario. Identify how a late or invalid input affects the output, propose a monitoring metric, and describe a safe recovery procedure. Compare your proposed approach against the production considerations above."
    }
  ],
  "experiment": {
    "description": "Illustrative scenario: Standardized value",
    "label": "Input value"
  },
  "references": [
    "https://scikit-learn.org/stable/modules/preprocessing.html"
  ]
};
c.experiment.calculate=v=>"Standardized value: "+String((v-50)/10);
export default c;
