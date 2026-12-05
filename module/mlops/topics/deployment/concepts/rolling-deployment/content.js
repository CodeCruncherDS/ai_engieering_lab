export default {
  "id": "rolling-deployment",
  "topic": "Deployment",
  "title": "Rolling deployment",
  "curriculumConcept": "rolling deployment",
  "scenario": "Replica-by-replica model upgrade",
  "fundamentals": "Replace instances gradually using surge and unavailability budgets. A replica counts as available only after model loading and readiness.",
  "architecture": "A controller creates or retires replicas within surge and unavailable limits, observes readiness and advances only after a replacement is available. A progress deadline identifies a stalled rollout.",
  "example": "In the illustrative replica-by-replica model upgrade scenario, the baseline computation produces completed: true; newReady: 4; minAvailable: 4; availabilityInvariant: true. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "During a rollout, total pods ≤ desired + maxSurge; available ≥ desired − maxUnavailable.",
  "code": "strategy = {\"rollingUpdate\": {\"maxSurge\": 1, \"maxUnavailable\": 0}}",
  "failure": "The alternate scenario changes failAt. The calculated outcome becomes completed: false; newReady: 1; minAvailable: 4; availabilityInvariant: true. Inject failure during the second replacement. Identify the retained replicas and explain what the rollout invariant guarantees and what it does not. Use readiness/startup probes, graceful termination, bounded progress deadlines and rollback. This deterministic lab uses one replacement per step.",
  "production": "Use readiness/startup probes, graceful termination, bounded progress deadlines and rollback. This deterministic lab uses one replacement per step.",
  "assessment": "Inject failure during the second replacement. Identify the retained replicas and explain what the rollout invariant guarantees and what it does not. Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for rolling deployment; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
  ],
  "choices": {},
  "language": "python"
};
