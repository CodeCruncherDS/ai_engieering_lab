export default {
  "id": "terraform-iac",
  "topic": "Infrastructure",
  "title": "Terraform state and plan",
  "curriculumConcept": "Terraform",
  "scenario": "Reconcile inference infrastructure",
  "fundamentals": "Terraform compares desired configuration with refreshed observed resources and stored state. A reviewed plan describes operations; provider-specific replacement rules and dependencies determine the real plan.",
  "architecture": "Version configuration and provider locks; use remote state with locking and access control. Refresh observed state, review changes, then apply the saved plan through an authorized pipeline.",
  "example": "In the illustrative reconcile inference infrastructure scenario, the baseline model computes creates: 0; updates: 1; deletes: 0; approved: true. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Each resource is create, delete, update or no-op in this attribute-only model; destructive changes require explicit approval.",
  "code": "terraform init -lockfile=readonly\nterraform plan -out=tfplan\nterraform show tfplan\n# Apply only the reviewed plan\nterraform apply tfplan",
  "failure": "The alternate case removes a managed resource. A deletion may be intended, but should be blocked until reviewed. Never blindly overwrite state to conceal drift.",
  "production": "Use separate state per environment, restricted credentials and plan review. This model does not implement provider lifecycle rules, imports or replacement dependencies.",
  "assessment": "Compare observed and desired state. Which operations might become replacements in a real provider?",
  "experiment": "Edit the inputs for terraform state and plan; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://developer.hashicorp.com/terraform/cli/commands/plan"
  ],
  "choices": {},
  "language": "bash"
};
