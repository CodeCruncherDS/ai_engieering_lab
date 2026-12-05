import {run,defaults,visual} from './experiment/model.js';
import {sequences} from './learn/sequences.js';
const c={
  "id": "selection",
  "topic": "Feature engineering",
  "title": "Feature selection",
  "sections": [
    {
      "title": "Fundamentals",
      "text": "Filter methods score features independently, wrappers evaluate subsets, embedded methods learn sparsity. Feature selection must be fitted inside cross-validation to prevent information leakage."
    },
    {
      "title": "Real-world example: Customer churn",
      "text": "Compare a compact churn model against a full model with temporal validation and feature acquisition cost.",
      "animation": {
        "duration": 40,
        "nodes": [
          "Partition validation folds",
          "Fit selector inside training fold",
          "Train compact model",
          "Evaluate held-out fold"
        ],
        "steps": [
          "Partition validation folds",
          "Fit selector inside training fold",
          "Train compact model",
          "Evaluate held-out fold"
        ],
        "kind": "selection"
      }
    },
    {
      "title": "Mathematics and measurement",
      "text": "Retention fraction = selected features / candidate features."
    },
    {
      "title": "Implementation example",
      "text": "from sklearn.pipeline import make_pipeline\nfrom sklearn.feature_selection import SelectKBest, f_classif\nfrom sklearn.linear_model import LogisticRegression\nmodel = make_pipeline(SelectKBest(f_classif, k=5), LogisticRegression())"
    },
    {
      "title": "Production failures and mitigation",
      "text": "Correlated features may substitute for each other; monitor selection stability and fairness.",
      "animation": {
        "duration": 35,
        "nodes": [
          "Partition validation folds",
          "Fit selector inside training fold",
          "Detect and isolate",
          "Recover safely"
        ],
        "steps": [
          "Partition validation folds",
          "Fit selector inside training fold",
          "Correlated features may substitute for each other; monitor selection stability and fairness.",
          "Verify output and resume only after validation"
        ],
        "kind": "selection"
      }
    },
    {
      "title": "Assessment",
      "text": "Explain the correctness invariant in this scenario. Identify how a late or invalid input affects the output, propose a monitoring metric, and describe a safe recovery procedure. Compare your proposed approach against the production considerations above."
    }
  ],
  "experiment": {
    "description": "Illustrative scenario: Selected from 100 features",
    "label": "Retained features (%)"
  },
  "references": [
    "https://scikit-learn.org/stable/modules/feature_selection.html"
  ]
};
c.experiment.calculate=v=>"Selected from 100 features: "+String(v);
c.sections.splice(1,0,{"title": "Selection and validation", "text": "Pearson correlation measures linear association; absolute magnitude ignores sign and does not detect nonlinear interactions. Constant vectors have undefined correlation; the toy ranking assigns them zero. Compare univariate filters, recursive elimination and embedded regularization inside nested or chronological validation. A strongly correlated duplicate may add no incremental value. Evaluate predictive performance, fairness, acquisition latency and stability rather than treating a correlation threshold as model quality."});
let sequence=0;for(const section of c.sections){if(section.animation)section.animation={...section.animation,...sequences[sequence++]};}
c.experiment={...c.experiment,run,defaults,visual};
c.references=["https://scikit-learn.org/stable/modules/feature_selection.html"];
export default c;
