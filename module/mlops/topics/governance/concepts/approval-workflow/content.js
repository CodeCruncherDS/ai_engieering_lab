export default {
  "id": "approval-workflow",
  "topic": "Governance",
  "title": "Independent model approvals",
  "curriculumConcept": "approvals",
  "scenario": "Risk committee release authorization",
  "fundamentals": "An approval is a decision about a specific immutable candidate under a declared policy, not a reusable checkbox. Separation of duties prevents a model author from being the only reviewer.",
  "architecture": "Evaluate the candidate version, validation status, reviewer identities, roles and approval timestamps. Require each independent reviewer role before promoting; reject stale or mismatched approvals.",
  "example": "In the illustrative risk committee release authorization scenario, the baseline model computes satisfied: [\"risk\", \"security\"]; missing: []; eligible: true. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Eligible iff validation passed and every required role has a distinct, authorized non-author reviewer approving this version within the validity window. The lab checks supplied authorized roles.",
  "code": "assert approval.model_digest == candidate_digest\nassert approval.reviewer != candidate.author\nassert approval.decision == \"approved\"\nassert approval.expires_at > now",
  "failure": "The alternate security approval refers to another version. Re-request review for the current immutable candidate; never transfer the stale approval.",
  "production": "Bind approvals to version, policy, evidence digest and reviewer identity. Revoke superseded decisions; support explicit emergency authorization and retrospective review according to policy.",
  "assessment": "Explain why approvals on model names instead of digests allow unsafe substitution. What should happen if an approver is also the author?",
  "experiment": "Edit the inputs for independent model approvals; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://www.nist.gov/itl/ai-risk-management-framework"
  ],
  "choices": {},
  "language": "python"
};
