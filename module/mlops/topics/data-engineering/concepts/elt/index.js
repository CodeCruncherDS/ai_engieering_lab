import {run,defaults,visual} from './experiment/model.js';
import {sequences} from './learn/sequences.js';
const c={
  "id": "elt",
  "topic": "Data engineering",
  "title": "ELT",
  "sections": [
    {
      "title": "Fundamentals",
      "text": "Load raw records first, then transform using warehouse or lakehouse compute. Separate raw, curated and consumption layers; version SQL and test contracts."
    },
    {
      "title": "Real-world example: Clickstream analytics",
      "text": "Persist immutable click events; create session aggregates in SQL. Restrict raw identifiers and expose only curated fields.",
      "animation": {
        "duration": 40,
        "nodes": [
          "Load raw click events",
          "Store immutable partition",
          "Execute warehouse SQL",
          "Publish curated aggregates"
        ],
        "steps": [
          "Load raw click events",
          "Store immutable partition",
          "Execute warehouse SQL",
          "Publish curated aggregates"
        ],
        "kind": "elt"
      }
    },
    {
      "title": "Mathematics and measurement",
      "text": "Curated row count depends on filters and aggregation grain; filtering alone retains N(1−p)."
    },
    {
      "title": "Implementation example",
      "text": "SELECT user_id, COUNT(*) AS clicks\nFROM raw_events\nWHERE event_type = 'click'\nGROUP BY user_id;"
    },
    {
      "title": "Production failures and mitigation",
      "text": "Late events require window recomputation; avoid exposing raw PII.",
      "animation": {
        "duration": 35,
        "nodes": [
          "Load raw click events",
          "Store immutable partition",
          "Detect and isolate",
          "Recover safely"
        ],
        "steps": [
          "Load raw click events",
          "Store immutable partition",
          "Late events require window recomputation; avoid exposing raw PII.",
          "Verify output and resume only after validation"
        ],
        "kind": "elt"
      }
    },
    {
      "title": "Assessment",
      "text": "Explain the correctness invariant in this scenario. Identify how a late or invalid input affects the output, propose a monitoring metric, and describe a safe recovery procedure. Compare your proposed approach against the production considerations above."
    }
  ],
  "experiment": {
    "description": "Illustrative scenario: Remaining events",
    "label": "Filtered rows (%)"
  },
  "references": [
    "https://docs.getdbt.com/"
  ]
};
c.experiment.calculate=v=>"Remaining events: "+String(10000-v*100);
c.sections.splice(1,0,{"title": "Incremental aggregate correctness", "text": "Preserve raw events and define the output grain before designing incremental SQL. A filter on event time is not necessarily safe for late arrivals; use ingestion offsets or a lookback interval and recompute affected keys. For an aggregate, replace the affected aggregate or merge sufficient statistics; blindly appending grouped results duplicates counts. Rebuild downstream tables when transformation logic changes. The lab calculates only the selected interval, not a full incremental warehouse merge."});
let sequence=0;for(const section of c.sections){if(section.animation)section.animation={...section.animation,...sequences[sequence++]};}
c.experiment={...c.experiment,run,defaults,visual};
c.references=["https://docs.getdbt.com/docs/build/incremental-models-overview"];
export default c;
