export default {
  "id": "alerting",
  "topic": "Observability",
  "title": "Alert evaluation and hysteresis",
  "curriculumConcept": "alerting",
  "scenario": "Sustained inference latency alarm",
  "fundamentals": "An alert rule evaluates a signal periodically and progresses from inactive to pending to firing after a sustained breach. Recovery may require a different threshold or multiple healthy evaluations to avoid flapping.",
  "architecture": "A periodic evaluator updates breach and recovery streaks; the state machine transitions to pending, firing and inactive, emitting one notification per firing transition.",
  "example": "In the illustrative sustained inference latency alarm scenario, the baseline computation produces fired: 1; resolved: 1; state: \"inactive\". Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "A firing transition occurs after N consecutive values > threshold; recover after M consecutive values ≤ recovery threshold.",
  "code": "alert = consecutive_breaches >= required_evaluations\nif alert and consecutive_healthy >= recovery_evaluations:\n    resolve_alert()",
  "failure": "The alternate scenario changes required. The calculated outcome becomes fired: 0; resolved: 0; state: \"inactive\". Require four consecutive breaches. Explain why transient spikes remain pending instead of firing. Handle missing telemetry explicitly, group notifications by incident, route to owners, define actionable runbooks and suppress duplicates. This lab assumes equally spaced complete observations.",
  "production": "Handle missing telemetry explicitly, group notifications by incident, route to owners, define actionable runbooks and suppress duplicates. This lab assumes equally spaced complete observations.",
  "assessment": "Require four consecutive breaches. Explain why transient spikes remain pending instead of firing. Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for alert evaluation and hysteresis; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://sre.google/workbook/alerting-on-slos/"
  ],
  "choices": {},
  "language": "python"
};
