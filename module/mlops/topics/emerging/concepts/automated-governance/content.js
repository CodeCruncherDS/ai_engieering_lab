export default {
  "id": "automated-governance",
  "topic": "Emerging",
  "title": "Continuous governance evidence",
  "curriculumConcept": "automated governance",
  "scenario": "Model risk-control review",
  "fundamentals": "Automated governance continuously checks version-specific evidence against controls and expiry policies. It should improve traceability without replacing independent judgment or legal compliance review.",
  "architecture": "Resolve the exact model version, evaluate required evidence for freshness and validity, block missing or failed controls, and retain the decision for audit.",
  "example": "At day 30, evaluation, security and approval evidence all match v4 and are within their validity periods. At day 41, all three expire. The controller blocks the model version pending renewed evidence rather than inheriting the earlier decision. This is synthetic instructional data.",
  "math": "Control passes iff evidence exists, version matches, issue date ≤ now ≤ issue date + TTL and evidence status passes.",
  "code": "valid = evidence.version == model_version and evidence.issued <= now <= evidence.expires and evidence.passed\nif not valid:\n    block_promotion(control_id)",
  "failure": "Expired security and approval evidence block continued admission. A previous approval is not automatically valid for a new model or policy revision.",
  "production": "Use signed evidence, explicit policy versions, separation of duties, exception expiration and immutable audit logs. This simulation does not establish regulatory compliance.",
  "assessment": "How do you revoke a release when a previously passing security control becomes invalid?",
  "experiment": "Change the parameters of continuous governance evidence and compare the computed outcomes. No external infrastructure is contacted.",
  "references": [
    "https://www.openpolicyagent.org/docs/",
    "https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning/"
  ],
  "choices": {},
  "language": "python"
};
