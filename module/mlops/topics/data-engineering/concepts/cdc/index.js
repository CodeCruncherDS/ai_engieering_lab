const c={
  "id": "cdc",
  "topic": "Data engineering",
  "title": "Change data capture",
  "sections": [
    {
      "title": "Fundamentals",
      "text": "CDC reads committed change logs, preserving source offsets and operation metadata. Bootstrap from a consistent snapshot, then apply inserts, updates and deletes. Deduplicate by source event identity."
    },
    {
      "title": "Real-world example: Inventory synchronization",
      "text": "Inventory quantity updates flow from a transactional database to a feature sink. Apply changes by key and sequence, including tombstones.",
      "animation": {
        "duration": 40,
        "nodes": [
          "Capture initial snapshot",
          "Read committed changes",
          "Apply keyed updates and deletes",
          "Checkpoint durable offset"
        ],
        "steps": [
          "Capture initial snapshot",
          "Read committed changes",
          "Apply keyed updates and deletes",
          "Checkpoint durable offset"
        ],
        "kind": "cdc"
      }
    },
    {
      "title": "Mathematics and measurement",
      "text": "If arrivals exceed sink throughput, backlog grows by (arrival − service) × elapsed time."
    },
    {
      "title": "Implementation example",
      "text": "def apply(state, key, value):\n    if value is None: state.pop(key, None)\n    else: state[key] = value"
    },
    {
      "title": "Production failures and mitigation",
      "text": "Checkpoint after durable writes; exactly-once requires coordinated source and sink semantics.",
      "animation": {
        "duration": 35,
        "nodes": [
          "Capture initial snapshot",
          "Read committed changes",
          "Detect and isolate",
          "Recover safely"
        ],
        "steps": [
          "Capture initial snapshot",
          "Read committed changes",
          "Checkpoint after durable writes; exactly-once requires coordinated source and sink semantics.",
          "Verify output and resume only after validation"
        ],
        "kind": "cdc"
      }
    },
    {
      "title": "Assessment",
      "text": "Explain the correctness invariant in this scenario. Identify how a late or invalid input affects the output, propose a monitoring metric, and describe a safe recovery procedure. Compare your proposed approach against the production considerations above."
    }
  ],
  "experiment": {
    "description": "Illustrative scenario: Backlog after 60 seconds",
    "label": "Events per second above sink capacity"
  },
  "references": [
    "https://debezium.io/documentation/"
  ]
};
c.experiment.calculate=v=>"Backlog after 60 seconds: "+String(v*60);
export default c;
