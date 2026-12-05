import {run,defaults,visual} from './experiment/model.js';
import {sequences} from './learn/sequences.js';
const c={
  "id": "online-offline",
  "topic": "Feature stores",
  "title": "Online and offline stores",
  "sections": [
    {
      "title": "Fundamentals",
      "text": "An offline store supports historical scans and joins; an online store optimizes entity-key lookups at low latency. Both must share definitions and compatible semantics. Materialization may be scheduled or streaming."
    },
    {
      "title": "Real-world example: Product recommendations",
      "text": "Product popularity is aggregated daily for training and copied to a serving key-value store; request-time features are computed separately.",
      "animation": {
        "duration": 40,
        "nodes": [
          "Compute historical popularity",
          "Write offline feature records",
          "Materialize latest per key",
          "Serve low-latency lookup"
        ],
        "steps": [
          "Compute historical popularity",
          "Write offline feature records",
          "Materialize latest per key",
          "Serve low-latency lookup"
        ],
        "kind": "online-offline"
      }
    },
    {
      "title": "Mathematics and measurement",
      "text": "Expected stale requests = request volume × stale fraction."
    },
    {
      "title": "Implementation example",
      "text": "def lookup(cache, entity, fallback=0):\n    return cache.get(entity, fallback)"
    },
    {
      "title": "Production failures and mitigation",
      "text": "Monitor freshness, parity, key cardinality, hot keys and online availability; define fallback behavior.",
      "animation": {
        "duration": 35,
        "nodes": [
          "Compute historical popularity",
          "Write offline feature records",
          "Detect and isolate",
          "Recover safely"
        ],
        "steps": [
          "Compute historical popularity",
          "Write offline feature records",
          "Monitor freshness, parity, key cardinality, hot keys and online availability; define fallback behavior.",
          "Verify output and resume only after validation"
        ],
        "kind": "online-offline"
      }
    },
    {
      "title": "Assessment",
      "text": "Explain the correctness invariant in this scenario. Identify how a late or invalid input affects the output, propose a monitoring metric, and describe a safe recovery procedure. Compare your proposed approach against the production considerations above."
    }
  ],
  "experiment": {
    "description": "Illustrative scenario: Stale requests out of 10000",
    "label": "Stale requests (%)"
  },
  "references": [
    "https://docs.feast.dev/"
  ]
};
c.experiment.calculate=v=>"Stale requests out of 10000: "+String(v*100);
c.sections.splice(1,0,{"title": "Freshness and parity", "text": "Measure feature age at request time separately from serving latency. Materialization lag reflects how far ingestion and synchronization trail source availability. A fast lookup can return stale values. Compare periodic batch updates with streaming updates, and monitor key coverage, hot-key load, offline/online parity and eviction. A fallback must be compatible with training semantics. The lab assumes all requests occur after the chosen sync time."});
let sequence=0;for(const section of c.sections){if(section.animation)section.animation={...section.animation,...sequences[sequence++]};}
c.experiment={...c.experiment,run,defaults,visual};
c.references=["https://github.com/feast-dev/feast/blob/master/docs/getting-started/concepts/data-ingestion.md"];
export default c;
