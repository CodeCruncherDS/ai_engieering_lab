export default {
  "id": "model-versions",
  "topic": "Registry",
  "title": "Registered models and immutable versions",
  "curriculumConcept": "versions",
  "scenario": "Fraud model artifact catalog",
  "fundamentals": "A registered model is a logical identity; versions identify individual logged artifacts. A run and a model version are distinct objects: one run can produce multiple models and registered versions may be copied across environments. Metadata includes source URI, run ID, signature, description and tags. Registry metadata is mutable; artifact bytes should remain immutable by storage policy. Registration alone does not validate or deploy a model.",
  "architecture": "Log a model to tracking storage, resolve its exact artifact URI and create a version in the registry. Associate source run and digest. A registration service can enforce idempotency using an operation key; do not assume the registry automatically deduplicates identical artifacts. Allocate monotonically increasing version IDs within this educational registry. Resolve version-specific URIs independently from alias references.",
  "example": "A fraud team logs candidate models and registers them from runs. The lab replays registration requests, rejects incomplete provenance and deduplicates repeated operation IDs. It displays the resulting catalog and demonstrates why a repeated artifact may legitimately become a separate version under a different registration operation.",
  "math": "Let next version = max(existing version IDs, 0)+1. Idempotency invariant: the same operation key and payload return the same version; the same key with a different payload must be rejected. A version-specific model URI resolves to one immutable artifact identity. The simulator’s digest values are illustrative labels, not actual SHA-256 digests.",
  "code": "import mlflow\nfrom mlflow import MlflowClient\n# model_uri points to a successfully logged model artifact.\nversion = mlflow.register_model(model_uri, \"fraud-model\")\nclient = MlflowClient()\nclient.set_model_version_tag(\"fraud-model\", version.version, \"validation\", \"pending\")\n# Record the registration operation key in your own durable release ledger.",
  "failure": "Retries can produce duplicate versions when registration is not idempotent; missing artifacts or signatures can make a version unusable. The alternate scenario reuses an operation ID with a different digest, and the simulated registration service rejects it. Quarantine incorrect versions and never mutate deployed artifact bytes in place.",
  "production": "Pin source artifacts, retain audit lineage and restrict model-version creation. Use model names and environment namespaces consistently. Require evidence of dataset, commit, evaluation, signature and artifact integrity. Retention must preserve any version referenced by an active deployment or rollback policy.",
  "assessment": "Q: Is a model run ID the same as a version ID? A: No, they identify different lifecycle objects. Exercise: repeat a registration with identical and different payloads. Explain why the simulator’s idempotency ledger belongs to your release service, not an assumption about MLflow internals.",
  "experiment": "Edit registration requests, artifact provenance and operation keys. Inspect deduplication and version allocation.",
  "references": [
    "https://mlflow.org/docs/latest/model-registry/",
    "https://mlflow.org/docs/latest/ml/model-registry/workflow",
    "https://docs.databricks.com/gcp/en/machine-learning/manage-model-lifecycle/"
  ],
  "choices": {},
  "language": "python"
};
