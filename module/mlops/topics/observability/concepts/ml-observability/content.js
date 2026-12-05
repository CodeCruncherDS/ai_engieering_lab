export default {
  "id": "ml-observability",
  "topic": "Observability",
  "title": "Model-specific observability",
  "curriculumConcept": "ML-specific observability",
  "scenario": "Version-aware inference quality incident",
  "fundamentals": "Operational telemetry must connect prediction events to model version, feature freshness, inference latency and later labels. Version-level breakdown prevents aggregate metrics from hiding a bad deployment.",
  "architecture": "Tag request telemetry with immutable model version and feature age; group by version, calculate operational rates and latency quantiles, and separately include only available label pairs in accuracy.",
  "example": "In the illustrative version-aware inference quality incident scenario, the baseline computation produces versions: 2; alertVersions: [\"v2\"]; staleRequests: 2. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "Per version: error rate=failed requests/total; stale fraction=features older than freshness limit/total; labelled accuracy uses available labels only.",
  "code": "span.set_attribute(\"model.version\", model_version)\nspan.set_attribute(\"feature.age_seconds\", feature_age)\n# Publish bounded aggregate metrics by model version.",
  "failure": "The alternate scenario changes freshness, maxError. The calculated outcome becomes versions: 2; alertVersions: []; staleRequests: 0. Relax freshness and error thresholds. Explain why a changed alert policy does not repair a stale feature or incorrect prediction. Use bounded version and endpoint labels; keep high-cardinality request IDs in traces/logs, store sensitive prediction details under governance and join labels with as-of semantics.",
  "production": "Use bounded version and endpoint labels; keep high-cardinality request IDs in traces/logs, store sensitive prediction details under governance and join labels with as-of semantics.",
  "assessment": "Relax freshness and error thresholds. Explain why a changed alert policy does not repair a stale feature or incorrect prediction. Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for model-specific observability; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://opentelemetry.io/docs/concepts/signals/"
  ],
  "choices": {},
  "language": "python"
};
