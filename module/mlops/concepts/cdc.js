const c={
  "id": "cdc",
  "topic": "Data engineering",
  "title": "CDC",
  "sections": [
    {
      "title": "Real-world problem and technical foundations",
      "text": "Inventory updates. Capture inserts, updates and deletes from a database change log. Track offsets, transaction ordering and tombstones; bootstrap from a consistent snapshot.",
      "animation": {
        "duration": 40,
        "nodes": [
          "Database",
          "Change log",
          "Broker",
          "Sink"
        ],
        "steps": [
          "Take consistent snapshot",
          "Read committed changes",
          "Apply keyed updates and deletes",
          "Checkpoint after durable write"
        ]
      }
    },
    {
      "title": "Production implementation and failure handling",
      "text": "Use idempotent consumers and reconcile source state after replay. Exactly-once claims depend on end-to-end sink semantics.",
      "animation": {
        "duration": 35,
        "nodes": [
          "Database",
          "Change log",
          "Broker",
          "Sink"
        ],
        "steps": [
          "Take consistent snapshot",
          "Read committed changes",
          "Use idempotent consumers and reconcile source state after replay. Exactly-once claims depend on end-to-end sink semantics.",
          "Checkpoint after durable write"
        ]
      }
    },
    {
      "title": "Assessment",
      "text": "For the inventory updates scenario, identify the input contract, expected output, failure detection and recovery procedure. Explain the trade-offs in the implementation above."
    }
  ],
  "experiment": {
    "description": "Illustrative deterministic calculation: Duplicate events out of 10000",
    "label": "Duplicate events (%)"
  },
  "references": [
    "https://debezium.io/documentation/"
  ]
};
c.experiment.calculate=v=>"Duplicate events out of 10000: "+(v*100).toFixed(2);
export default c;
