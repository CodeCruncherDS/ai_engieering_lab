export default {
  "id": "model-aliases",
  "topic": "Registry",
  "title": "Aliases, pinned references and runtime resolution",
  "curriculumConcept": "aliases",
  "scenario": "Champion/challenger model routing",
  "fundamentals": "A model alias is a mutable named reference to a registered version, while a numeric version URI identifies a specific version. Aliases such as Champion and Challenger express lifecycle intent but do not inherently authorize deployment. MLflow supports loading a model by alias; a process that already loaded a version generally continues using that loaded artifact until explicitly refreshed.",
  "architecture": "A release service resolves an alias to a version, validates the candidate, updates the named pointer and records the old and new values in an audit ledger. Consumers may load by alias at startup or resolve and pin a version for a reproducible batch. Avoid assuming alias reassignment immediately reloads a running service or makes all replicas consistent.",
  "example": "A service starts with Champion pointing to version 1 while Challenger points to version 2. The lab updates Champion, compares version-specific reads with alias reads and simulates consumers that refresh or continue serving the previously loaded model. It makes registry metadata and runtime state visibly distinct.",
  "math": "Alias resolution is a mapping A[name] → version at resolution time. Pinned reference resolves to constant v. Runtime model version = last successfully loaded version. Update of A does not alter loaded memory. The simulated reference update validates target existence; real APIs may require platform-specific privileges and concurrency controls.",
  "code": "import mlflow\nfrom mlflow import MlflowClient\nclient = MlflowClient()\nclient.set_registered_model_alias(\"fraud-model\", \"champion\", \"2\")\nresolved = client.get_model_version_by_alias(\"fraud-model\", \"champion\")\nmodel = mlflow.pyfunc.load_model(f\"models:/fraud-model/{resolved.version}\")\n# Deploy the resolved version explicitly; log the loaded version per request.",
  "failure": "A consumer might continue serving an old version after an alias changes; concurrent releases can overwrite each other’s intent. The second sequence disables reload to show registry/runtime divergence. Use a release lock or conditional orchestration, reconcile loaded versions and avoid reporting deployment success until runtime health checks pass.",
  "production": "Prefer pinned version URIs for batch reproducibility and audit. Use aliases as release pointers, not mutable artifact names. Record actor, previous target, desired target and release ID. Ensure permission boundaries around alias updates, validate the target, and monitor actual serving versions separately.",
  "assessment": "Q: Does changing Champion restart all serving processes? A: Not automatically; the serving deployment must load or refresh. Exercise: set target to version 3 and toggle reload, then compare the pinned batch and live alias reference. Explain why the registry pointer and service version can differ.",
  "experiment": "Edit registered versions, aliases, target version, pinned read and runtime refresh behavior.",
  "references": [
    "https://mlflow.org/docs/latest/model-registry/",
    "https://mlflow.org/docs/latest/ml/model-registry/workflow/",
    "https://docs.databricks.com/gcp/en/machine-learning/manage-model-lifecycle/migrate-to-uc"
  ],
  "choices": {},
  "language": "python"
};
