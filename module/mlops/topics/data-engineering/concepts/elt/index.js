const c={
  "id": "elt",
  "topic": "Data engineering",
  "title": "ELT",
  "sections": [
    {
      "title": "Real-world problem and technical foundations",
      "text": "Clickstream analytics. Load raw events into durable storage before transforming them with warehouse compute. Preserve raw lineage and isolate curated tables.",
      "animation": {
        "duration": 40,
        "nodes": [
          "Events",
          "Raw lake",
          "SQL",
          "Curated"
        ],
        "steps": [
          "Ingest raw clicks",
          "Persist immutable partition",
          "Run SQL transformations",
          "Publish feature table"
        ]
      }
    },
    {
      "title": "Production implementation and failure handling",
      "text": "Restrict raw PII access and version SQL transformations; test incremental rebuilds.",
      "animation": {
        "duration": 35,
        "nodes": [
          "Events",
          "Raw lake",
          "SQL",
          "Curated"
        ],
        "steps": [
          "Ingest raw clicks",
          "Persist immutable partition",
          "Restrict raw PII access and version SQL transformations; test incremental rebuilds.",
          "Publish feature table"
        ]
      }
    },
    {
      "title": "Assessment",
      "text": "For the clickstream analytics scenario, identify the input contract, expected output, failure detection and recovery procedure. Explain the trade-offs in the implementation above."
    }
  ],
  "experiment": {
    "description": "Illustrative deterministic calculation: Filtered rows out of 10000",
    "label": "Filtered rows (%)"
  },
  "references": [
    "https://docs.getdbt.com/"
  ]
};
c.experiment.calculate=v=>"Filtered rows out of 10000: "+(v*100).toFixed(2);
export default c;
