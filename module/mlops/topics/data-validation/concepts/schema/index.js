const c={
  "id": "schema",
  "topic": "Data validation",
  "title": "Schema validation",
  "sections": [
    {
      "title": "Real-world problem and technical foundations",
      "text": "Bank transaction ingestion. Validate names, types, nullability, ranges and categorical domains before publishing a dataset. Version contracts and distinguish compatible additions from breaking changes.",
      "animation": {
        "duration": 40,
        "nodes": [
          "Producer",
          "Contract",
          "Validator",
          "Quarantine"
        ],
        "steps": [
          "Receive transaction records",
          "Compare types and required fields",
          "Reject incompatible rows",
          "Publish validated records"
        ]
      }
    },
    {
      "title": "Production implementation and failure handling",
      "text": "Quarantine invalid records; report violation counts by producer. Never silently coerce identifiers or timestamps.",
      "animation": {
        "duration": 35,
        "nodes": [
          "Producer",
          "Contract",
          "Validator",
          "Quarantine"
        ],
        "steps": [
          "Receive transaction records",
          "Compare types and required fields",
          "Quarantine invalid records; report violation counts by producer. Never silently coerce identifiers or timestamps.",
          "Publish validated records"
        ]
      }
    },
    {
      "title": "Assessment",
      "text": "For the bank transaction ingestion scenario, identify the input contract, expected output, failure detection and recovery procedure. Explain the trade-offs in the implementation above."
    }
  ],
  "experiment": {
    "description": "Illustrative deterministic calculation: Expected rejected records out of 10000",
    "label": "Invalid records (%)"
  },
  "references": [
    "https://greatexpectations.io/"
  ]
};
c.experiment.calculate=v=>"Expected rejected records out of 10000: "+(v*100).toFixed(2);
export default c;
