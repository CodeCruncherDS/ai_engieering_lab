export default {
  "id": "network-policy",
  "topic": "Security",
  "title": "Kubernetes network-policy evaluation",
  "curriculumConcept": "network policies",
  "scenario": "Inference service east-west traffic",
  "fundamentals": "NetworkPolicy constrains network traffic for selected Pods when enforced by a compatible networking implementation. Isolation is directional: source egress and destination ingress must each permit the flow if isolated. Policies are additive; the absence of a match is not a deny unless the Pod is isolated for that direction.",
  "architecture": "For each flow, inspect source egress and destination ingress permissions. This lab uses named endpoints and explicit allowed edges; it omits selectors, IP blocks, protocols and ports.",
  "example": "In the illustrative inference service east-west traffic scenario, the baseline model computes allowed: 2; blocked: 1. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Allowed = (egress not isolated ∨ explicit egress edge) ∧ (ingress not isolated ∨ explicit ingress edge).",
  "code": "apiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: deny-ingress\nspec:\n  podSelector: {}\n  policyTypes: [Ingress]",
  "failure": "The alternate removes the destination ingress edge; allowed egress alone cannot reach the isolated destination. Verify connectivity and CNI enforcement.",
  "production": "Begin with explicit default-deny where appropriate, permit DNS and required dependencies, and test ingress/egress separately. Network policies do not replace service authentication.",
  "assessment": "Explain why a default-deny ingress policy does not automatically restrict egress. Model both directions for feature-store access.",
  "experiment": "Edit the inputs for kubernetes network-policy evaluation; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://kubernetes.io/docs/concepts/services-networking/network-policies/"
  ],
  "choices": {},
  "language": "yaml"
};
