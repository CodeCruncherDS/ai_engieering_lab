export default {
  "id": "model-rollback",
  "topic": "Registry",
  "title": "Rollback and runtime reconciliation",
  "curriculumConcept": "rollback",
  "scenario": "Recovery from a bad model release",
  "fundamentals": "Rollback restores a previously approved artifact or release configuration after a candidate causes harm. A registry pointer change is only part of recovery; serving replicas must load the desired model and pass health checks. Rollback may fail if a prior model no longer matches feature schemas, dependencies or infrastructure. Some failures require rolling forward with a compatible fix.",
  "architecture": "Monitor deployment quality and service-level indicators against predeclared thresholds. On breach, stop rollout, select a retained approved compatible version, update the desired reference and redeploy/reload the serving layer. Track each replica’s loaded version and readiness. Reconcile registry intent and actual traffic; preserve incident evidence and prevent automatic re-promotion of the failed candidate.",
  "example": "A new version raises errors across a service fleet. The simulator computes weighted error rate from request and error counts, chooses the highest retained approved compatible prior version, and simulates a rollout across replicas. A partial reload leaves some replicas on the bad version and keeps the recovery incomplete.",
  "math": "Aggregate error rate = Σerrors/Σrequests, not the unweighted mean of replica rates. Rollback trigger = error rate > threshold and total requests ≥ minimum evidence. Complete recovery requires every targeted replica successfully loading the desired version and meeting readiness. The simulator does not infer future error reduction solely from version change.",
  "code": "from mlflow import MlflowClient\nclient = MlflowClient()\n# prior_version is a retained, approved and compatibility-checked artifact.\nclient.set_registered_model_alias(model_name, \"champion\", prior_version)\n# Reconfigure the serving system to the resolved version.\n# Verify each replica reports the expected version and is ready.\n# Preserve incident metrics and invalidate the failed release candidate.",
  "failure": "The previous version may be incompatible with the current request contract or unavailable after retention cleanup. The alternate sequence makes one replica fail to reload, leaving reconciliation incomplete. Do not declare recovery based on a successful alias API response alone; isolate unhealthy replicas or use a safe fallback.",
  "production": "Keep immutable artifacts and feature contracts for rollback windows; test rollback before release. Use canary gates, per-version metrics, sample-size thresholds and human escalation for high-risk changes. Prevent rollback loops with release state and cooldown. Record the bad version, affected replicas and evidence; verify traffic health after rollback.",
  "assessment": "Q: Can a registry alias change alone be considered a rollback? A: No, actual runtime versions and health must be reconciled. Exercise: raise minimum requests so the trigger does not fire, then mark every prior version incompatible. Explain how the incident response differs.",
  "experiment": "Edit replica counts and versions, error threshold, minimum requests, compatible candidates and reload failures.",
  "references": [
    "https://mlflow.org/docs/latest/ml/model-registry/workflow/",
    "https://docs.databricks.com/gcp/en/machine-learning/manage-model-lifecycle/"
  ],
  "choices": {},
  "language": "python"
};
