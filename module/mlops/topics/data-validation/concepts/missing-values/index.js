const c={
  "id": "missing-values",
  "topic": "Data validation",
  "title": "Missing values",
  "sections": [
    {
      "title": "Fundamentals",
      "text": "Missingness may be MCAR, MAR or MNAR. The mechanism is an assumption, not something established by a missing-value count alone. Numeric median imputation is robust to extreme values; categorical unknown buckets preserve absence. Fit imputation only on the training set."
    },
    {
      "title": "Real-world example: Hospital appointment demand",
      "text": "Appointment demand features may lack weather readings. Persist the training median, add a missingness indicator if useful, and monitor missingness separately from prediction accuracy.",
      "animation": {
        "duration": 40,
        "nodes": [
          "Profile missing readings",
          "Fit median on training set",
          "Apply persisted median to inference",
          "Monitor changes in missingness"
        ],
        "steps": [
          "Profile missing readings",
          "Fit median on training set",
          "Apply persisted median to inference",
          "Monitor changes in missingness"
        ],
        "kind": "missing-values"
      }
    },
    {
      "title": "Mathematics and measurement",
      "text": "Imputed value = training median when x is missing. Missing rate = missing / total."
    },
    {
      "title": "Implementation example",
      "text": "from statistics import median\ntrain = [10, 20, None, 90]\nm = median(x for x in train if x is not None)\nresult = [m if x is None else x for x in [None, 80]]"
    },
    {
      "title": "Production failures and mitigation",
      "text": "Never impute missing labels without a justified labeling strategy. Monitor shifts in the missingness mechanism.",
      "animation": {
        "duration": 35,
        "nodes": [
          "Profile missing readings",
          "Fit median on training set",
          "Detect and isolate",
          "Recover safely"
        ],
        "steps": [
          "Profile missing readings",
          "Fit median on training set",
          "Never impute missing labels without a justified labeling strategy. Monitor shifts in the missingness mechanism.",
          "Verify output and resume only after validation"
        ],
        "kind": "missing-values"
      }
    },
    {
      "title": "Assessment",
      "text": "Explain the correctness invariant in this scenario. Identify how a late or invalid input affects the output, propose a monitoring metric, and describe a safe recovery procedure. Compare your proposed approach against the production considerations above."
    }
  ],
  "experiment": {
    "description": "Illustrative scenario: Readings to impute",
    "label": "Missing readings (%)"
  },
  "references": [
    "https://scikit-learn.org/stable/modules/impute.html"
  ]
};
c.experiment.calculate=v=>"Readings to impute: "+String(v*100);
export default c;
