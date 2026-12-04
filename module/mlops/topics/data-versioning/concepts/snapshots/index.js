const c={
  "id": "snapshots",
  "topic": "Data versioning",
  "title": "Snapshots",
  "sections": [
    {
      "title": "Real-world problem and technical foundations",
      "text": "Demand forecast training. A table snapshot identifies a consistent version of data and metadata. Record snapshot IDs with model runs to reproduce training inputs.",
      "animation": {
        "duration": 40,
        "nodes": [
          "Table",
          "Snapshot",
          "Training",
          "Registry"
        ],
        "steps": [
          "Commit new table version",
          "Pin snapshot identifier",
          "Train using pinned data",
          "Record snapshot with model"
        ]
      }
    },
    {
      "title": "Production implementation and failure handling",
      "text": "Retention and vacuum may remove historical files; coordinate retention with audit requirements.",
      "animation": {
        "duration": 35,
        "nodes": [
          "Table",
          "Snapshot",
          "Training",
          "Registry"
        ],
        "steps": [
          "Commit new table version",
          "Pin snapshot identifier",
          "Retention and vacuum may remove historical files; coordinate retention with audit requirements.",
          "Record snapshot with model"
        ]
      }
    },
    {
      "title": "Assessment",
      "text": "For the demand forecast training scenario, identify the input contract, expected output, failure detection and recovery procedure. Explain the trade-offs in the implementation above."
    }
  ],
  "experiment": {
    "description": "Illustrative deterministic calculation: Changed rows out of 10000",
    "label": "Changed rows (%)"
  },
  "references": [
    "https://docs.delta.io/"
  ]
};
c.experiment.calculate=v=>"Changed rows out of 10000: "+(v*100).toFixed(2);
export default c;
