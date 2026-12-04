const c={
  "id": "etl",
  "topic": "Data engineering",
  "title": "ETL",
  "sections": [
    {
      "title": "Fundamentals",
      "text": "Extract, transform, load validates and reshapes data before the destination commit. Incremental extraction uses a durable watermark and deterministic deduplication. Commit the output and checkpoint only after successful processing."
    },
    {
      "title": "Real-world example: Retail sales warehouse",
      "text": "POS records are extracted, currency normalized, duplicates removed, and the target partition replaced transactionally.",
      "animation": {
        "duration": 40,
        "nodes": [
          "Extract source partition",
          "Normalize transaction values",
          "Deduplicate and validate",
          "Commit partition and watermark"
        ],
        "steps": [
          "Extract source partition",
          "Normalize transaction values",
          "Deduplicate and validate",
          "Commit partition and watermark"
        ],
        "kind": "etl"
      }
    },
    {
      "title": "Mathematics and measurement",
      "text": "Accepted = extracted − rejected − duplicates (disjoint counts)."
    },
    {
      "title": "Implementation example",
      "text": "def dedupe(rows):\n    return list({r[\"id\"]: r for r in rows}.values())"
    },
    {
      "title": "Production failures and mitigation",
      "text": "A failed write must not advance the watermark. Replay with idempotent keys.",
      "animation": {
        "duration": 35,
        "nodes": [
          "Extract source partition",
          "Normalize transaction values",
          "Detect and isolate",
          "Recover safely"
        ],
        "steps": [
          "Extract source partition",
          "Normalize transaction values",
          "A failed write must not advance the watermark. Replay with idempotent keys.",
          "Verify output and resume only after validation"
        ],
        "kind": "etl"
      }
    },
    {
      "title": "Assessment",
      "text": "Explain the correctness invariant in this scenario. Identify how a late or invalid input affects the output, propose a monitoring metric, and describe a safe recovery procedure. Compare your proposed approach against the production considerations above."
    }
  ],
  "experiment": {
    "description": "Illustrative scenario: Accepted rows",
    "label": "Rejected rows (%)"
  },
  "references": [
    "https://airflow.apache.org/docs/"
  ]
};
c.experiment.calculate=v=>"Accepted rows: "+String(10000-v*100);
export default c;
