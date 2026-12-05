export default {
  "id": "registry-governance",
  "topic": "Registry",
  "title": "Registry governance, permissions and Unity Catalog",
  "curriculumConcept": "registry governance",
  "scenario": "Governed multi-environment model lifecycle",
  "fundamentals": "Model governance connects artifact lineage, authorization, approvals, risk evidence and audit trails. Databricks Unity Catalog supports registered models in a three-level namespace catalog.schema.model and model versions with aliases. Its permissions and identity hierarchy differ from an OSS MLflow registry. A registry should not let every trainer deploy into production; enforce least privilege and separation of duties in a release service.",
  "architecture": "Use separate development and production registered model identities or namespaces, with service principals scoped to the required actions. Register candidate evidence, require independent review, copy or register an approved artifact in the production namespace, and assign an alias through an authorized release identity. Record who requested, approved and executed each action. Lineage connects the source data, training run and version.",
  "example": "A governed loan-model release uses three illustrative roles: trainer, reviewer and deployer. The simulator processes register, approve, promote and load actions against an explicit policy and an append-only audit trace. The requester cannot approve their own candidate. An unauthorized production promotion is denied, and rejected events remain visible.",
  "math": "Authorization(action) = role permission ∧ resource scope ∧ required prior state ∧ separation of duties. Promotion additionally requires an approved candidate and an independent reviewer. Audit event includes sequence, actor, action, resource and decision. This is a teaching policy, not an implementation of Unity Catalog’s actual privilege evaluator.",
  "code": "import mlflow\nfrom mlflow import MlflowClient\nmlflow.set_registry_uri(\"databricks-uc\")\nclient = MlflowClient()\n# Use approved service principals and three-level UC names.\n# Copy/register a validated source version into the production registered model\n# using a supported workflow and your governance approvals.\nclient.set_registered_model_alias(\"prod.risk.loan_model\", \"Champion\", approved_version)",
  "failure": "A trainer with broad production rights can bypass review. Enforce namespace permissions, independent approval and a trusted release identity. The alternate scenario attempts promotion by the trainer before approval and self-approval by the requester; both fail. Missing lineage should block governed promotion under policy rather than be silently ignored.",
  "production": "Use platform-native permissions, audit logs and service identities; design a separate approval system with tamper-resistant evidence. Avoid broad catalog ownership or shared credentials. Keep model signatures, model cards, evaluation records and dataset versions. Review privilege grants periodically and test denied as well as allowed paths. Map this educational policy to the actual platform’s documented privilege rules.",
  "assessment": "Q: Are aliases equivalent to security stages? A: No; aliases are references, and privileges plus release policy enforce access. Exercise: attempt self-approval, then grant the reviewer role to a distinct actor. Explain why denied actions also belong in audit records.",
  "experiment": "Edit actor roles and operation sequence. Observe permission checks, independent approval and audit evidence.",
  "references": [
    "https://docs.databricks.com/gcp/en/machine-learning/manage-model-lifecycle/",
    "https://docs.databricks.com/gcp/en/machine-learning/manage-model-lifecycle/migrate-to-uc",
    "https://mlflow.org/docs/latest/ml/model-registry/workflow/"
  ],
  "choices": {},
  "language": "python"
};
