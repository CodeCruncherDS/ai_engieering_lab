export default {
  "id": "infrastructure-isolation",
  "topic": "Infrastructure",
  "title": "Tenant isolation boundaries",
  "curriculumConcept": "infrastructure isolation",
  "scenario": "Shared ML training platform",
  "fundamentals": "Isolation prevents one tenant from accessing another tenant’s compute, data or privileged services. Namespaces alone are not a hard security boundary; use dedicated nodes or clusters where threat models require it.",
  "architecture": "For this simplified admission model, verify workload namespace, node pool ownership, privilege policy and mounted data ownership before allocation. Treat isolation, authorization and resource fairness as separate controls.",
  "example": "In the illustrative shared ml training platform scenario, the baseline model computes passed: true; failed: []. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Admission requires every isolation invariant to hold; no single namespace match overrides a forbidden mount or privilege.",
  "code": "apiVersion: v1\nkind: Pod\nmetadata:\n  namespace: tenant-a\nspec:\n  nodeSelector:\n    pool: tenant-a\n  securityContext:\n    runAsNonRoot: true\n  containers:\n  - name: trainer\n    image: registry.example/model@sha256:<digest>\n    securityContext:\n      allowPrivilegeEscalation: false",
  "failure": "The alternate mounts another tenant’s dataset. The model rejects the job even when node pool and namespace match.",
  "production": "Enforce namespace-scoped RBAC, Pod Security Admission, network policies, workload identity, storage authorization and dedicated infrastructure for stronger isolation.",
  "assessment": "Which controls protect the kernel versus data access? Explain the residual risk of sharing a host.",
  "experiment": "Edit the inputs for tenant isolation boundaries; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://kubernetes.io/docs/concepts/security/multi-tenancy/"
  ],
  "choices": {},
  "language": "yaml"
};
