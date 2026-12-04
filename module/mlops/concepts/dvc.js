const c={
  "id": "dvc",
  "topic": "Data versioning",
  "title": "DVC",
  "sections": [
    {
      "title": "Real-world problem and technical foundations",
      "text": "Image classifier datasets. DVC tracks data and pipeline metadata in Git while storing large artifacts in remote storage. Reproduce stages using declared dependencies and outputs.",
      "animation": {
        "duration": 40,
        "nodes": [
          "Git",
          "DVC metadata",
          "Remote",
          "Training"
        ],
        "steps": [
          "Hash dataset",
          "Commit metadata",
          "Push artifacts to remote",
          "Restore matching dataset for training"
        ]
      }
    },
    {
      "title": "Production implementation and failure handling",
      "text": "Pin environment and code as well as data; verify remote access and retention.",
      "animation": {
        "duration": 35,
        "nodes": [
          "Git",
          "DVC metadata",
          "Remote",
          "Training"
        ],
        "steps": [
          "Hash dataset",
          "Commit metadata",
          "Pin environment and code as well as data; verify remote access and retention.",
          "Restore matching dataset for training"
        ]
      }
    },
    {
      "title": "Assessment",
      "text": "For the image classifier datasets scenario, identify the input contract, expected output, failure detection and recovery procedure. Explain the trade-offs in the implementation above."
    }
  ],
  "experiment": {
    "description": "Illustrative deterministic calculation: Changed records out of 10000",
    "label": "Changed data (%)"
  },
  "references": [
    "https://dvc.org/doc"
  ]
};
c.experiment.calculate=v=>"Changed records out of 10000: "+(v*100).toFixed(2);
export default c;
