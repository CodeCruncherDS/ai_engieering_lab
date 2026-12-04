const c={
  "id": "dvc",
  "topic": "Data versioning",
  "title": "DVC",
  "sections": [
    {
      "title": "Fundamentals",
      "text": "DVC records dataset and pipeline metadata in Git and stores larger objects in content-addressed remote storage. Reproducibility also requires code, environment, parameters and seeds."
    },
    {
      "title": "Real-world example: Image classification",
      "text": "An image dataset is updated; commit its DVC metadata and upload the matching data objects. Restore the old Git revision and pull its data for comparison.",
      "animation": {
        "duration": 40,
        "nodes": [
          "Hash image dataset",
          "Record metadata in Git",
          "Upload data objects",
          "Restore pinned revision"
        ],
        "steps": [
          "Hash image dataset",
          "Record metadata in Git",
          "Upload data objects",
          "Restore pinned revision"
        ],
        "kind": "dvc"
      }
    },
    {
      "title": "Mathematics and measurement",
      "text": "Storage growth depends on unique changed objects, not simply the number of versions."
    },
    {
      "title": "Implementation example",
      "text": "dvc add data/images\ndvc push\ngit add data/images.dvc .gitignore\ngit commit -m \"Version training images\""
    },
    {
      "title": "Production failures and mitigation",
      "text": "Check remote access, object availability and retention before claiming reproducibility.",
      "animation": {
        "duration": 35,
        "nodes": [
          "Hash image dataset",
          "Record metadata in Git",
          "Detect and isolate",
          "Recover safely"
        ],
        "steps": [
          "Hash image dataset",
          "Record metadata in Git",
          "Check remote access, object availability and retention before claiming reproducibility.",
          "Verify output and resume only after validation"
        ],
        "kind": "dvc"
      }
    },
    {
      "title": "Assessment",
      "text": "Explain the correctness invariant in this scenario. Identify how a late or invalid input affects the output, propose a monitoring metric, and describe a safe recovery procedure. Compare your proposed approach against the production considerations above."
    }
  ],
  "experiment": {
    "description": "Illustrative scenario: Changed MB in a 1000 MB dataset (simplified)",
    "label": "Changed data (%)"
  },
  "references": [
    "https://dvc.org/doc"
  ]
};
c.experiment.calculate=v=>"Changed MB in a 1000 MB dataset (simplified): "+String(v*10);
export default c;
