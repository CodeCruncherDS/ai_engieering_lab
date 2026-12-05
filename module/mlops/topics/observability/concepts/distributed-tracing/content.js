export default {
  "id": "distributed-tracing",
  "topic": "Observability",
  "title": "Distributed traces and critical path",
  "curriculumConcept": "traces",
  "scenario": "Feature retrieval plus inference request",
  "fundamentals": "A distributed trace connects spans using trace and parent IDs. Parallel operations overlap; summing their durations double-counts time. The elapsed root duration includes gaps and overlap. A dependency DAG can approximate a critical path when dependency edges and durations are known.",
  "architecture": "Propagate a trace context across gateway, parallel feature/auth dependencies and model inference; map known dependency edges to a DAG and compute the longest duration path.",
  "example": "In the illustrative feature retrieval plus inference request scenario, the baseline computation produces criticalPath: [\"gateway\", \"features\", \"predict\"]; criticalDuration: 15; sumDurations: 18; scheduledElapsed: 15. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "Critical path duration = maximum sum of task durations along a dependency path; exclusive time is a different quantity.",
  "code": "with tracer.start_as_current_span(\"inference\") as span:\n    span.set_attribute(\"model.version\", version)\n    result = model.predict(features)",
  "failure": "The alternate scenario changes tasks. The calculated outcome becomes criticalPath: [\"gateway\", \"auth\", \"predict\"]; criticalDuration: 15; sumDurations: 18; scheduledElapsed: 15. Swap the feature and auth durations. Explain why the critical path changes while elapsed time and total work stay constant. Propagate trace context across services and async boundaries; sample consistently, instrument queueing and distinguish causal dependencies from simple parent-child nesting.",
  "production": "Propagate trace context across services and async boundaries; sample consistently, instrument queueing and distinguish causal dependencies from simple parent-child nesting.",
  "assessment": "Swap the feature and auth durations. Explain why the critical path changes while elapsed time and total work stay constant. Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for distributed traces and critical path; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://opentelemetry.io/docs/concepts/signals/traces/"
  ],
  "choices": {},
  "language": "python"
};
