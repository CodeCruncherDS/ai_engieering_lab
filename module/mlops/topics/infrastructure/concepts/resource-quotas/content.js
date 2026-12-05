export default {
  "id": "resource-quotas",
  "topic": "Infrastructure",
  "title": "ResourceQuota admission",
  "curriculumConcept": "resource quotas",
  "scenario": "Multi-tenant training namespace",
  "fundamentals": "ResourceQuota controls aggregate namespace resource usage; LimitRange may define per-object constraints and defaults. Admission rejects a new resource that exceeds any applicable hard quota. Quotas do not reserve actual node capacity.",
  "architecture": "Read current admitted usage, evaluate each requested workload against hard limits for CPU, memory and GPU, admit atomically if all dimensions fit, update usage only on successful admission.",
  "example": "In the illustrative multi-tenant training namespace scenario, the baseline model computes admitted: 2; used: [12, 48, 4]; remaining: [4, 16, 0]. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "For every dimension d, used_d + request_d ≤ quota_d. Rejected workloads do not consume quota.",
  "code": "apiVersion: v1\nkind: ResourceQuota\nmetadata:\n  name: training-budget\nspec:\n  hard:\n    requests.cpu: \"16\"\n    requests.memory: 64Gi\n    requests.nvidia.com/gpu: \"4\"",
  "failure": "The alternate GPU quota is exhausted even though CPU and memory are available. The admission decision is independent of node placement.",
  "production": "Set quotas with explicit requests, monitor rejection events, and apply workload priorities. Quota changes require capacity and budget review.",
  "assessment": "Which jobs are admitted if you reorder submissions? Why does a successful quota admission not guarantee scheduling?",
  "experiment": "Edit the inputs for resourcequota admission; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://kubernetes.io/docs/concepts/policy/resource-quotas/"
  ],
  "choices": {},
  "language": "yaml"
};
