const c={
  "id": "streaming",
  "topic": "Data engineering",
  "title": "Streaming",
  "sections": [
    {
      "title": "Real-world problem and technical foundations",
      "text": "Payment fraud events. Process unbounded events using event-time windows, watermarks and state. Late events may update results depending on allowed lateness.",
      "animation": {
        "duration": 40,
        "nodes": [
          "Payments",
          "Broker",
          "Window",
          "Features"
        ],
        "steps": [
          "Receive payment events",
          "Assign event timestamps",
          "Aggregate windowed counts",
          "Publish features and checkpoint"
        ]
      }
    },
    {
      "title": "Production implementation and failure handling",
      "text": "Bound state retention; monitor lag and backpressure. Use durable checkpoints and replayable inputs.",
      "animation": {
        "duration": 35,
        "nodes": [
          "Payments",
          "Broker",
          "Window",
          "Features"
        ],
        "steps": [
          "Receive payment events",
          "Assign event timestamps",
          "Bound state retention; monitor lag and backpressure. Use durable checkpoints and replayable inputs.",
          "Publish features and checkpoint"
        ]
      }
    },
    {
      "title": "Assessment",
      "text": "For the payment fraud events scenario, identify the input contract, expected output, failure detection and recovery procedure. Explain the trade-offs in the implementation above."
    }
  ],
  "experiment": {
    "description": "Illustrative deterministic calculation: Late events out of 10000",
    "label": "Late events (%)"
  },
  "references": [
    "https://flink.apache.org/"
  ]
};
c.experiment.calculate=v=>"Late events out of 10000: "+(v*100).toFixed(2);
export default c;
