import {run,defaults,visual} from './experiment/model.js';
import {sequences} from './learn/sequences.js';
const c={
  "id": "leakage",
  "topic": "Data validation",
  "title": "Data leakage",
  "sections": [
    {
      "title": "Fundamentals",
      "text": "Leakage occurs when training features contain information not available at the prediction timestamp, or evaluation observations influence fitting. Split temporally and group by entity when repeated examples can overlap. Fit preprocessing inside each training fold."
    },
    {
      "title": "Real-world example: Credit underwriting",
      "text": "At loan application time, a future repayment status cannot be known. An as-of join admits only feature events with event time and availability time no later than the application timestamp.",
      "animation": {
        "duration": 40,
        "nodes": [
          "Set application cutoff",
          "Identify future repayment data",
          "Exclude unavailable features",
          "Evaluate later applications"
        ],
        "steps": [
          "Set application cutoff",
          "Identify future repayment data",
          "Exclude unavailable features",
          "Evaluate later applications"
        ],
        "kind": "leakage"
      }
    },
    {
      "title": "Mathematics and measurement",
      "text": "Leakage count = sum of rows whose feature availability exceeds prediction time."
    },
    {
      "title": "Implementation example",
      "text": "def available(feature_time, arrival_time, prediction_time):\n    return max(feature_time, arrival_time) <= prediction_time"
    },
    {
      "title": "Production failures and mitigation",
      "text": "Event time alone is insufficient if the event arrived late. Audit availability timestamps and label windows.",
      "animation": {
        "duration": 35,
        "nodes": [
          "Set application cutoff",
          "Identify future repayment data",
          "Detect and isolate",
          "Recover safely"
        ],
        "steps": [
          "Set application cutoff",
          "Identify future repayment data",
          "Event time alone is insufficient if the event arrived late. Audit availability timestamps and label windows.",
          "Verify output and resume only after validation"
        ],
        "kind": "leakage"
      }
    },
    {
      "title": "Assessment",
      "text": "Explain the correctness invariant in this scenario. Identify how a late or invalid input affects the output, propose a monitoring metric, and describe a safe recovery procedure. Compare your proposed approach against the production considerations above."
    }
  ],
  "experiment": {
    "description": "Illustrative scenario: Leaked rows",
    "label": "Future feature rows (%)"
  },
  "references": [
    "https://scikit-learn.org/stable/common_pitfalls.html"
  ]
};
c.experiment.calculate=v=>"Leaked rows: "+String(v*100);
c.sections.splice(1,0,{"title": "Temporal and entity boundaries", "text": "Define prediction time, label horizon, source event time and availability time separately. Purge training labels whose observation horizon overlaps a validation boundary. For repeated customers use group-based splitting when evaluating unseen entities; use chronological splitting when predicting future behavior of existing entities. Fit scalers, encoders, selectors and imputers within the training fold. A high validation score is not proof of leakage; investigate suspicious proxies with ablation and compare online performance."});
let sequence=0;for(const section of c.sections){if(section.animation)section.animation={...section.animation,...sequences[sequence++]};}
c.experiment={...c.experiment,run,defaults,visual};
c.references=["https://scikit-learn.org/stable/common_pitfalls.html"];
export default c;
