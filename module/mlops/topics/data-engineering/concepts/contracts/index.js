const c={
  "id": "contracts",
  "topic": "Data engineering",
  "title": "Data contracts",
  "sections": [
    {
      "title": "Real-world problem and technical foundations",
      "text": "Product catalog feeds. A contract defines schema, semantic constraints, ownership, freshness and compatibility expectations between producers and consumers.",
      "animation": {
        "duration": 40,
        "nodes": [
          "Producer",
          "Contract",
          "CI",
          "Consumer"
        ],
        "steps": [
          "Propose schema change",
          "Check compatibility",
          "Reject breaking revision",
          "Publish compatible feed"
        ]
      }
    },
    {
      "title": "Production implementation and failure handling",
      "text": "Enforce compatibility in CI and runtime; coordinate breaking changes using versioned interfaces.",
      "animation": {
        "duration": 35,
        "nodes": [
          "Producer",
          "Contract",
          "CI",
          "Consumer"
        ],
        "steps": [
          "Propose schema change",
          "Check compatibility",
          "Enforce compatibility in CI and runtime; coordinate breaking changes using versioned interfaces.",
          "Publish compatible feed"
        ]
      }
    },
    {
      "title": "Assessment",
      "text": "For the product catalog feeds scenario, identify the input contract, expected output, failure detection and recovery procedure. Explain the trade-offs in the implementation above."
    }
  ],
  "experiment": {
    "description": "Illustrative deterministic calculation: Contract violations out of 10000",
    "label": "Violations (%)"
  },
  "references": [
    "https://open-data-contract-standard.github.io/"
  ]
};
c.experiment.calculate=v=>"Contract violations out of 10000: "+(v*100).toFixed(2);
export default c;
