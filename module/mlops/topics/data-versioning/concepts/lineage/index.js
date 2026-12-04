const c={
  "id": "lineage",
  "topic": "Data versioning",
  "title": "Lineage",
  "sections": [
    {
      "title": "Real-world problem and technical foundations",
      "text": "Insurance risk models. Track relationships between source datasets, transformations, features, runs and deployed artifacts. Capture identifiers and timestamps rather than relying on filenames.",
      "animation": {
        "duration": 40,
        "nodes": [
          "Source",
          "Feature job",
          "Run",
          "Model"
        ],
        "steps": [
          "Register source dataset",
          "Record transformation inputs",
          "Associate run with artifacts",
          "Trace deployed model back to source"
        ]
      }
    },
    {
      "title": "Production implementation and failure handling",
      "text": "Use lineage to identify affected models after upstream defects; validate completeness across tools.",
      "animation": {
        "duration": 35,
        "nodes": [
          "Source",
          "Feature job",
          "Run",
          "Model"
        ],
        "steps": [
          "Register source dataset",
          "Record transformation inputs",
          "Use lineage to identify affected models after upstream defects; validate completeness across tools.",
          "Trace deployed model back to source"
        ]
      }
    },
    {
      "title": "Assessment",
      "text": "For the insurance risk models scenario, identify the input contract, expected output, failure detection and recovery procedure. Explain the trade-offs in the implementation above."
    }
  ],
  "experiment": {
    "description": "Illustrative deterministic calculation: Potentially affected records out of 10000",
    "label": "Affected records (%)"
  },
  "references": [
    "https://openlineage.io/docs/"
  ]
};
c.experiment.calculate=v=>"Potentially affected records out of 10000: "+(v*100).toFixed(2);
export default c;
