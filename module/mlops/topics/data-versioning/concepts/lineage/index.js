import {run,defaults,visual} from './experiment/model.js';
import {sequences} from './learn/sequences.js';
const c={
  "id": "lineage",
  "topic": "Data versioning",
  "title": "Lineage",
  "sections": [
    {
      "title": "Fundamentals",
      "text": "Lineage links source datasets, transformations, runs and model artifacts with stable identifiers. Capture input/output versions and timestamps; track column-level lineage where supported."
    },
    {
      "title": "Real-world example: Insurance underwriting",
      "text": "A defective premium calculation affects a feature table and two downstream models. Traverse descendants to identify impacted runs and deployments.",
      "animation": {
        "duration": 40,
        "nodes": [
          "Register source version",
          "Capture feature job lineage",
          "Associate model run and artifact",
          "Trace affected descendants"
        ],
        "steps": [
          "Register source version",
          "Capture feature job lineage",
          "Associate model run and artifact",
          "Trace affected descendants"
        ],
        "kind": "lineage"
      }
    },
    {
      "title": "Mathematics and measurement",
      "text": "Blast radius = reachable downstream assets in a directed graph."
    },
    {
      "title": "Implementation example",
      "text": "def descendants(graph, start):\n    seen, todo = set(), list(graph.get(start, []))\n    while todo:\n        n = todo.pop()\n        if n not in seen:\n            seen.add(n); todo.extend(graph.get(n, []))\n    return seen"
    },
    {
      "title": "Production failures and mitigation",
      "text": "Missing lineage edges cause underestimated impact. Validate instrumentation and ownership.",
      "animation": {
        "duration": 35,
        "nodes": [
          "Register source version",
          "Capture feature job lineage",
          "Detect and isolate",
          "Recover safely"
        ],
        "steps": [
          "Register source version",
          "Capture feature job lineage",
          "Missing lineage edges cause underestimated impact. Validate instrumentation and ownership.",
          "Verify output and resume only after validation"
        ],
        "kind": "lineage"
      }
    },
    {
      "title": "Assessment",
      "text": "Explain the correctness invariant in this scenario. Identify how a late or invalid input affects the output, propose a monitoring metric, and describe a safe recovery procedure. Compare your proposed approach against the production considerations above."
    }
  ],
  "experiment": {
    "description": "Illustrative scenario: Affected downstream jobs (2 per partition, 100 partitions)",
    "label": "Affected source partitions (%)"
  },
  "references": [
    "https://openlineage.io/docs/"
  ]
};
c.experiment.calculate=v=>"Affected downstream jobs (2 per partition, 100 partitions): "+String(v*2);
c.sections.splice(1,0,{"title": "Graph semantics and impact analysis", "text": "A job is a reusable processing definition; a run is a specific execution; datasets identify persistent inputs and outputs. Capture run IDs and dataset versions to distinguish historical and current dependency graphs. Reachability supports blast-radius analysis, but does not prove all reachable consumers used the defective partition. Use column and partition metadata to narrow impact. A visited set prevents cycles from causing unbounded traversal."});
let sequence=0;for(const section of c.sections){if(section.animation)section.animation={...section.animation,...sequences[sequence++]};}
c.experiment={...c.experiment,run,defaults,visual};
c.references=["https://openlineage.io/docs/spec/object-model/"];
export default c;
