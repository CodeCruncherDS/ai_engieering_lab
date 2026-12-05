export default {
  "id": "audit-evidence",
  "topic": "Governance",
  "title": "Audit trail completeness",
  "curriculumConcept": "audit",
  "scenario": "Investigate a model promotion",
  "fundamentals": "An audit trail records who did what, when, on which resource and with which outcome. Ordered events support accountability, but event identifiers and completeness checks alone are not cryptographic tamper evidence.",
  "architecture": "Collect version-specific events, validate event identity and chronological order, match required stage sequence and actor presence, preserve event retention and access controls.",
  "example": "In the illustrative investigate a model promotion scenario, the baseline model computes ordered: true; matched: 4; coverage: 1; complete: true. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Coverage = matched required stages / total stages. Required stages must appear in chronological sequence for the selected model version.",
  "code": "import logging\nlogging.info(\"model_promotion\", extra={\"actor\": actor, \"version\": version, \"decision\": decision, \"request_id\": request_id})",
  "failure": "The alternate loses the approval event. The deployment is not auditable to the declared policy; investigate logging loss and reconstruct only from trustworthy evidence.",
  "production": "Use structured append-oriented logs, trusted timestamps, protected storage, retention and correlation IDs. Avoid logging raw secrets or unnecessary personal data.",
  "assessment": "Distinguish an audit record from a metric and a trace. What protection is required to detect tampering?",
  "experiment": "Edit the inputs for audit trail completeness; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/",
    "https://www.nist.gov/itl/ai-risk-management-framework"
  ],
  "choices": {},
  "language": "python"
};
