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
export default c;
