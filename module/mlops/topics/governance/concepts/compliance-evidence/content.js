export default {
  "id": "compliance-evidence",
  "topic": "Governance",
  "title": "Policy-to-evidence mapping",
  "curriculumConcept": "compliance evidence",
  "scenario": "Governed model release checklist",
  "fundamentals": "Compliance evidence connects an applicable control to a specific, current and trustworthy record. Passing an internal checklist is not a legal certification; applicable requirements vary by jurisdiction and use case.",
  "architecture": "Maintain a control catalog, collect signed or otherwise authenticated evidence with candidate IDs and expiry, validate required controls, report missing or stale evidence separately.",
  "example": "In the illustrative governed model release checklist scenario, the baseline model computes coverage: 1; missing: []; passed: true. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Evidence coverage=valid controls / required controls. Valid evidence is for the exact version, verified, unexpired and issued no later than the review time.",
  "code": "valid = (record.version == candidate_version\n         and record.verified\n         and record.issued_at <= now < record.expires_at)",
  "failure": "The alternate evidence has expired. Refresh the underlying control assessment rather than editing timestamps or accepting a stale attestation.",
  "production": "Use a versioned control mapping, evidence ownership, approval history and audit retention. Consult qualified compliance reviewers for real regulatory obligations.",
  "assessment": "Map data retention and access review controls to evidence artifacts. Why is 100% coverage of an incomplete control catalog insufficient?",
  "experiment": "Edit the inputs for policy-to-evidence mapping; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://www.nist.gov/itl/ai-risk-management-framework"
  ],
  "choices": {},
  "language": "python"
};
