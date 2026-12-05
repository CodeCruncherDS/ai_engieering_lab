export default {
  "id": "databricks-uc",
  "topic": "Cloud",
  "title": "Databricks MLflow and Unity Catalog lifecycle",
  "curriculumConcept": "Databricks",
  "scenario": "Publish a Unity Catalog governed model",
  "fundamentals": "Databricks integrates MLflow run tracking and Unity Catalog model registry. A model version is immutable in identity; aliases are mutable pointers. Serving endpoints explicitly configured for a version require reconciliation when a desired alias changes.",
  "architecture": "Track the training run and data lineage, register a model with signature in a catalog.schema.model namespace, resolve the approved alias to a version, verify permissions and artifact compatibility, reconcile the served version and retain audit evidence.",
  "example": "In the illustrative publish a unity catalog governed model scenario, the baseline model computes desiredVersion: 7; endpointVersion: 7; eligible: true; reconciled: true. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Desired version=alias target; deploy only when target has validation, signature, and required privileges. Reconciled iff observed endpoint version equals desired version after an authorized update.",
  "code": "import mlflow\nfrom mlflow import MlflowClient\nmlflow.set_registry_uri(\"databricks-uc\")\nclient = MlflowClient()\nversion = client.get_model_version_by_alias(\"prod.ml.forecast\", \"Champion\")\n# Configure the serving endpoint with version.version; verify readiness.",
  "failure": "The alternate denies the deployment identity EXECUTE-like model access in this policy abstraction. Do not assume changing an alias updates a version-pinned endpoint.",
  "production": "Use fully qualified names, signatures, catalog/schema/model permissions and immutable artifacts. Retain run and table lineage; keep deploy authorization distinct from model approval. Verify actual endpoint update APIs and permissions for the workspace.",
  "assessment": "Explain alias versus model version versus currently loaded endpoint. Design a reconciliation process for a stale endpoint following promotion.",
  "experiment": "Edit the inputs for databricks mlflow and unity catalog lifecycle; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://docs.databricks.com/gcp/en/machine-learning/manage-model-lifecycle/",
    "https://docs.databricks.com/gcp/en/mlflow/"
  ],
  "choices": {},
  "language": "python"
};
