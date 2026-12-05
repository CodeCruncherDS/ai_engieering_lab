export default {
  "id": "structured-logging",
  "topic": "Observability",
  "title": "Structured logs and correlation",
  "curriculumConcept": "logs",
  "scenario": "Inference request incident investigation",
  "fundamentals": "Structured logs encode event attributes such as timestamp, severity, service, trace ID, model version and error class. Correlation reconstructs events for one request without relying on free-text matching.",
  "architecture": "Services emit structured events to a collector; query by trace identifier and severity, then sort by event time to reconstruct request chronology.",
  "example": "In the illustrative inference request incident investigation scenario, the baseline computation produces matched: 2; errors: 1; services: [\"model\", \"api\"]. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "Filter by exact request identifier and minimum severity; sort by event timestamp. Error count is not request failure rate unless deduplicated and paired with a denominator.",
  "code": "logger.info(\"inference_completed\", extra={\"trace_id\": trace_id, \"model_version\": version, \"latency_ms\": latency})",
  "failure": "The alternate scenario changes traceId, minSeverity. The calculated outcome becomes matched: 2; errors: 0; services: [\"api\", \"model\"]. Change trace ID and minimum severity. Why is the resulting error-event count not an error-rate SLI? Redact secrets and raw features, define schemas and retention, distinguish event and ingest time, avoid uncontrolled high-cardinality indexes.",
  "production": "Redact secrets and raw features, define schemas and retention, distinguish event and ingest time, avoid uncontrolled high-cardinality indexes.",
  "assessment": "Change trace ID and minimum severity. Why is the resulting error-event count not an error-rate SLI? Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for structured logs and correlation; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://opentelemetry.io/docs/concepts/signals/"
  ],
  "choices": {
    "minSeverity": [
      "DEBUG",
      "INFO",
      "WARN",
      "ERROR",
      "FATAL"
    ]
  },
  "language": "python"
};
