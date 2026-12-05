export default {
  "id": "automated-rollback",
  "topic": "Deployment",
  "title": "Automated rollback",
  "curriculumConcept": "automated rollback",
  "scenario": "Error-triggered release controller",
  "fundamentals": "A rollback controller compares observed candidate errors against a policy over consecutive windows, then sets desired state back to the known-good version. Reconciliation verifies actual loaded state.",
  "architecture": "A controller evaluates consecutive eligible telemetry windows, writes the previous version into desired state when the gate fails, and separately observes actual state until reconciliation succeeds.",
  "example": "In the illustrative error-triggered release controller scenario, the baseline computation produces triggered: true; desired: \"champion\"; actual: \"champion\"; recovered: true. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "error rate = errors / requests; trigger after N consecutive violating eligible windows.",
  "code": "if consecutive_bad >= required_windows:\n    desired_version = previous_version\n    reconcile(desired_version)",
  "failure": "The alternate scenario changes errors. The calculated outcome becomes triggered: false; desired: \"candidate\"; actual: \"candidate\"; recovered: false. Remove one violating window or set reconciliation false. Distinguish a rollback request from successful runtime recovery. Require sample sufficiency, hysteresis and idempotent desired-state writes. Preserve evidence and check actual route convergence before declaring recovery.",
  "production": "Require sample sufficiency, hysteresis and idempotent desired-state writes. Preserve evidence and check actual route convergence before declaring recovery.",
  "assessment": "Remove one violating window or set reconciliation false. Distinguish a rollback request from successful runtime recovery. Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for automated rollback; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://sre.google/workbook/alerting-on-slos/"
  ],
  "choices": {},
  "language": "python"
};
