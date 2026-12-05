export default {
  "id": "iam-policy",
  "topic": "Security",
  "title": "IAM policy evaluation",
  "curriculumConcept": "IAM",
  "scenario": "Training role accessing object storage",
  "fundamentals": "Identity and resource policies control who can perform an action against a resource. In AWS policy evaluation, an applicable explicit deny overrides an allow; permissions boundaries, SCPs and session policies can further restrict access.",
  "architecture": "Match the requested action and resource against applicable statements, then apply deny precedence and a boundary gate. This lab implements exact action/resource matches and a wildcard for the entire field, not the full AWS policy language.",
  "example": "In the illustrative training role accessing object storage scenario, the baseline model computes allowMatch: true; explicitDeny: false; boundary: true; allowed: true. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Allow = matching allow ∧ no matching deny ∧ boundary permits. Default deny when no applicable allow exists.",
  "code": "{\n  \"Version\":\"2012-10-17\",\n  \"Statement\":[{\"Effect\":\"Allow\",\"Action\":\"s3:GetObject\",\"Resource\":\"arn:aws:s3:::training-input/*\"}]\n}",
  "failure": "The alternate request targets a protected object with an explicit deny. A broad allow does not override that restriction.",
  "production": "Use dedicated workload roles, short-lived credentials, scoped actions and resources, access analysis and audit logs. Resource policies and cross-account access require separate evaluation.",
  "assessment": "Show how a wildcard allow can be constrained by a deny and by a permission boundary. Why is identity alone insufficient?",
  "experiment": "Edit the inputs for iam policy evaluation; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  ],
  "choices": {},
  "language": "json"
};
