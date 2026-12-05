export default {
  "id": "experiment-tracking",
  "topic": "Experimentation",
  "title": "Experiment tracking and run comparison",
  "curriculumConcept": "experiment tracking",
  "scenario": "Loan scoring model development",
  "fundamentals": "An experiment groups related training runs. A run records parameters, time-series metrics, tags, source identifiers and artifact references. MLflow Tracking separates metadata persistence from artifact storage. Metrics may have multiple steps; parameters are configuration rather than mutable observations. A nested run can represent one trial of a parent search.",
  "architecture": "Training workers log to a tracking service; a backend persists metadata and artifact storage retains model binaries, plots and evaluation files. Search runs by status, tag or metric. Use stable run IDs rather than names and associate registered versions with artifact provenance. A finished run is not automatically approved for production.",
  "example": "Compare candidate loan-score models. Failed and incomplete runs are excluded from selection; candidates that violate latency or lack artifacts are ineligible. The winner is the highest validation AUC among eligible runs, with explicit deterministic tie-breaking.",
  "math": "Eligible(r) = FINISHED ∧ artifactPresent ∧ latency ≤ SLA ∧ metricPresent. Choose argmax AUC among eligible runs; a tie is resolved by run ID. Do not combine incomparable dataset versions or validation protocols.",
  "code": "import mlflow\nmlflow.set_experiment(\"loan-risk\")\nwith mlflow.start_run(run_name=\"baseline\"):\n    mlflow.log_params({\"max_depth\": 5, \"data_version\": \"42\"})\n    mlflow.log_metric(\"validation_auc\", 0.82)\n    mlflow.log_artifact(\"evaluation.json\")\n# Search and compare runs before registering the selected artifact.",
  "failure": "A partial upload or failed training can leave metrics without a deployable model. Filter by successful status, ensure the artifact exists, and validate run lineage. The alternate scenario tightens the latency budget, showing that a high-quality model can fail operational eligibility.",
  "production": "Use a durable backend and versioned artifact bucket; secure access by experiment ownership. Record immutable dataset and code IDs, split policy, inference benchmark environment and metric direction. Keep secrets out of tags and enforce retention independently for model artifacts and logs.",
  "assessment": "Q: Why not choose the run with the highest AUC alone? A: Operational constraints, artifacts, comparable evaluation and approval matter. Exercise: tighten the latency budget until no run qualifies. Describe a run retention policy that preserves deployable models.",
  "experiment": "Edit run records, required dataset version and latency SLA. Compare eligibility and ranking.",
  "references": [
    "https://mlflow.org/docs/latest/ml/tracking",
    "https://mlflow.org/docs/latest/model-registry/"
  ],
  "choices": {},
  "language": "python"
};
