const c={
  "id": "streaming",
  "topic": "Data engineering",
  "title": "Streaming",
  "sections": [
    {
      "title": "Fundamentals",
      "text": "Event-time windows group records by when they occurred, not processing time. Watermarks express progress; allowed lateness defines how long results remain revisable. Maintain bounded state and durable checkpoints."
    },
    {
      "title": "Real-world example: Fraud velocity features",
      "text": "Compute the count of transactions in the last five minutes per account. Late events may update aggregates or go to a side output.",
      "animation": {
        "duration": 40,
        "nodes": [
          "Receive timestamped payments",
          "Assign event-time windows",
          "Advance watermark",
          "Emit or revise fraud features"
        ],
        "steps": [
          "Receive timestamped payments",
          "Assign event-time windows",
          "Advance watermark",
          "Emit or revise fraud features"
        ],
        "kind": "streaming"
      }
    },
    {
      "title": "Mathematics and measurement",
      "text": "Window membership: start ≤ event timestamp < end."
    },
    {
      "title": "Implementation example",
      "text": "def window_start(event_seconds, size=300):\n    return event_seconds // size * size"
    },
    {
      "title": "Production failures and mitigation",
      "text": "Monitor consumer lag, state growth and backpressure. Replay cannot restore correctness without deterministic state handling.",
      "animation": {
        "duration": 35,
        "nodes": [
          "Receive timestamped payments",
          "Assign event-time windows",
          "Detect and isolate",
          "Recover safely"
        ],
        "steps": [
          "Receive timestamped payments",
          "Assign event-time windows",
          "Monitor consumer lag, state growth and backpressure. Replay cannot restore correctness without deterministic state handling.",
          "Verify output and resume only after validation"
        ],
        "kind": "streaming"
      }
    },
    {
      "title": "Assessment",
      "text": "Explain the correctness invariant in this scenario. Identify how a late or invalid input affects the output, propose a monitoring metric, and describe a safe recovery procedure. Compare your proposed approach against the production considerations above."
    }
  ],
  "experiment": {
    "description": "Illustrative scenario: Late events in 10000",
    "label": "Late events (%)"
  },
  "references": [
    "https://flink.apache.org/"
  ]
};
c.experiment.calculate=v=>"Late events in 10000: "+String(v*100);
export default c;
