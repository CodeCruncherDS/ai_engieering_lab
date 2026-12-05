export default {
  "id": "disaster-recovery",
  "topic": "Reliability",
  "title": "Disaster recovery: RPO and RTO",
  "curriculumConcept": "disaster recovery",
  "scenario": "Regional model endpoint outage",
  "fundamentals": "Recovery point objective bounds tolerable data loss; recovery time objective bounds time to restore service. They are targets, not backup frequencies or guarantees.",
  "architecture": "Restore a versioned model, feature schema, checkpoint, secrets and serving configuration in the secondary location. Replay events, verify freshness and smoke-test before switching traffic.",
  "example": "The incident occurs at minute 120, with a recoverable checkpoint at minute 105. Recovery point loss is 15 minutes. Detection (3), restoration (18), replay (4), and validation (5) total 30 minutes. Both objectives (20 and 35 minutes) pass. This is synthetic instructional data.",
  "math": "Observed RPO = incident time − latest recoverable point; RTO = detection + restoration + replay + verification in this serial model.",
  "code": "rpo = incident_time - recovered_checkpoint_time\nrto = detection + restoration + replay + validation\nassert rpo <= rpo_target and rto <= rto_target",
  "failure": "Older backup and slower restoration miss both objectives. A successful backup alone does not prove recoverability.",
  "production": "Practice isolated restore drills; test data integrity, cross-region permissions, dependency recovery and traffic cutover. Real phases can overlap.",
  "assessment": "Which dependencies must be restored before a registered model can safely serve?",
  "experiment": "Change the parameters of disaster recovery: rpo and rto and compare the computed outcomes. No external infrastructure is contacted.",
  "references": [
    "https://docs.cloud.google.com/architecture/framework/perspectives/ai-ml/reliability",
    "https://sre.google/sre-book/addressing-cascading-failures/"
  ],
  "choices": {},
  "language": "python"
};
