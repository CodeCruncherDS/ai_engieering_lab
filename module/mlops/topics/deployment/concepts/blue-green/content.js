export default {
  "id": "blue-green",
  "topic": "Deployment",
  "title": "Blue-green deployment",
  "curriculumConcept": "blue-green",
  "scenario": "Dual model serving environments",
  "fundamentals": "Provision a fully ready candidate environment, validate it and atomically change the desired traffic pointer. Keep the previous environment available for rollback. In-flight requests may still reach the previous environment.",
  "architecture": "Blue and green are separate serving stacks with independent readiness and capacity. A release controller validates green, changes the desired routing pointer and drains blue after convergence.",
  "example": "In the illustrative dual model serving environments scenario, the baseline computation produces active: \"green\"; capacity: 400; cutover: true; totalReplicas: 8. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "available capacity after cutover = ready green replicas × per-replica capacity. Require capacity ≥ demand.",
  "code": "if green_ready and green_capacity >= demand:\n    router.switch_to(\"green\")\n    drain(\"blue\")",
  "failure": "The alternate scenario changes readyGreen. The calculated outcome becomes active: \"blue\"; capacity: 400; cutover: false; totalReplicas: 8. Make only two green replicas ready. Explain why a successful test suite alone cannot justify cutover. Check schema compatibility, warmed models, routing convergence and drain deadlines. Double-running cost is a deliberate rollback trade-off.",
  "production": "Check schema compatibility, warmed models, routing convergence and drain deadlines. Double-running cost is a deliberate rollback trade-off.",
  "assessment": "Make only two green replicas ready. Explain why a successful test suite alone cannot justify cutover. Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for blue-green deployment; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://kserve.github.io/website/docs/reference/crd-api"
  ],
  "choices": {},
  "language": "python"
};
