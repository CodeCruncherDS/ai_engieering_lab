import {run,defaults,visual} from './experiment/model.js';
import {sequences} from './learn/sequences.js';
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
c.sections.splice(1,0,{"title": "Missingness mechanisms and evaluation", "text": "Under MCAR missingness is independent of observed and unobserved values; MAR conditions on observed covariates; MNAR depends on unavailable information. These mechanisms are not identifiable from missingness rate alone. Compare median, mean, constant, iterative and nearest-neighbor imputation using held-out performance and segment error. Retain masks when missingness itself is predictive and available at inference. The simulator uses training-only univariate statistics; multivariate imputation requires a fitted estimator."});
let sequence=0;for(const section of c.sections){if(section.animation)section.animation={...section.animation,...sequences[sequence++]};}
c.experiment={...c.experiment,run,defaults,visual};
c.references=["https://scikit-learn.org/stable/modules/impute.html"];
export default c;
