export default {
  "id": "governed-model-lineage",
  "topic": "Governance",
  "title": "Governed model lineage and impact analysis",
  "curriculumConcept": "model lineage",
  "scenario": "Identify models affected by a dataset defect",
  "fundamentals": "Lineage connects immutable data snapshots, transformations, runs, model versions and deployments. When a source is invalidated, traversal finds downstream affected artifacts; it does not prove they are defective without impact evaluation.",
  "architecture": "Record directed input-to-output dependencies and version identifiers, traverse from an invalidated source, list reachable model and deployment nodes, quarantine or reevaluate the affected set.",
  "example": "In the illustrative identify models affected by a dataset defect scenario, the baseline model computes affected: [\"run:r1\", \"model:v1\", \"endpoint:A\"]; deployments: [\"endpoint:A\"]; count: 3. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Impact(source) = all reachable descendants in the directed graph; breadth-first traversal uses a visited set and is O(V+E) with adjacency lists.",
  "code": "from collections import deque\nqueue, seen = deque([invalidated]), {invalidated}\nwhile queue:\n    for child in adjacency[queue.popleft()]:\n        if child not in seen:\n            seen.add(child)\n            queue.append(child)",
  "failure": "The alternate invalidates an unrelated source snapshot. Only its reachable consumers should be flagged, avoiding a blanket shutdown. Missing lineage can cause false negatives.",
  "production": "Capture exact snapshot, run and model IDs rather than mutable names; ensure edges are complete, validate ingestion and limit access to sensitive metadata.",
  "assessment": "Trace the affected deployment from a corrupt dataset version. Why must rollback use a known-good lineage branch?",
  "experiment": "Edit the inputs for governed model lineage and impact analysis; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://openlineage.io/docs/",
    "https://docs.databricks.com/gcp/en/machine-learning/manage-model-lifecycle/"
  ],
  "choices": {},
  "language": "python"
};
