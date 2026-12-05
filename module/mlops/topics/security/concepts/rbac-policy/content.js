export default {
  "id": "rbac-policy",
  "topic": "Security",
  "title": "Kubernetes role-based access",
  "curriculumConcept": "RBAC",
  "scenario": "Namespace-scoped model service account",
  "fundamentals": "Kubernetes RBAC grants permissions through Roles or ClusterRoles and bindings. RBAC is additive; it has no native deny rule. RoleBinding limits the grants to a namespace even when referencing a ClusterRole.",
  "architecture": "Resolve bindings for a subject and requested namespace, collect granted resource verbs, and admit if any applicable role contains the requested verb/resource pair. This lab models namespaced requests only.",
  "example": "In the illustrative namespace-scoped model service account scenario, the baseline model computes allowed: true; matchingBindings: 1. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Authorized = ∃ binding(subject, scope) with a matching role rule. No matching grant means deny.",
  "code": "kubectl auth can-i get pods --as=system:serviceaccount:ml:trainer -n ml",
  "failure": "A service account bound to a role in the ML namespace attempts access in another namespace. The alternate case is denied.",
  "production": "Avoid wildcard verbs and cluster-wide bindings where possible. Restrict escalation, role binding, impersonation and access to Secrets. Real evaluation also accounts for API groups and resource names.",
  "assessment": "Differentiate Role, ClusterRole, RoleBinding and ClusterRoleBinding. Test why granting access to one namespace does not grant cluster-wide access.",
  "experiment": "Edit the inputs for kubernetes role-based access; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://kubernetes.io/docs/reference/access-authn-authz/rbac/"
  ],
  "choices": {},
  "language": "bash"
};
