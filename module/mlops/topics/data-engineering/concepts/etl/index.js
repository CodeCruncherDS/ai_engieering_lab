const c={
  "id": "etl",
  "topic": "Data engineering",
  "title": "ETL",
  "sections": [
    {
      "title": "Real-world problem and technical foundations",
      "text": "Retail sales warehouse. Extract source records, transform into a canonical schema, then load validated output. Use incremental watermarks and idempotent writes.",
      "animation": {
        "duration": 40,
        "nodes": [
          "POS",
          "Extract",
          "Transform",
          "Warehouse"
        ],
        "steps": [
          "Read sales records",
          "Normalize currency and timestamps",
          "Deduplicate transaction IDs",
          "Commit validated partition"
        ]
      }
    },
    {
      "title": "Production implementation and failure handling",
      "text": "Handle late records, duplicates and partial writes with staging and reconciliation.",
      "animation": {
        "duration": 35,
        "nodes": [
          "POS",
          "Extract",
          "Transform",
          "Warehouse"
        ],
        "steps": [
          "Read sales records",
          "Normalize currency and timestamps",
          "Handle late records, duplicates and partial writes with staging and reconciliation.",
          "Commit validated partition"
        ]
      }
    },
    {
      "title": "Assessment",
      "text": "For the retail sales warehouse scenario, identify the input contract, expected output, failure detection and recovery procedure. Explain the trade-offs in the implementation above."
    }
  ],
  "experiment": {
    "description": "Illustrative deterministic calculation: Accepted rows out of 10000",
    "label": "Rejected rows (%)"
  },
  "references": [
    "https://airflow.apache.org/docs/"
  ]
};
c.experiment.calculate=v=>"Accepted rows out of 10000: "+(10000-v*100).toFixed(2);
export default c;
