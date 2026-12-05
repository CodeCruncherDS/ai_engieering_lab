export default {
  "id": "opentelemetry",
  "topic": "Observability",
  "title": "OpenTelemetry and trace sampling",
  "curriculumConcept": "OpenTelemetry",
  "scenario": "Telemetry ingestion cost control",
  "fundamentals": "OpenTelemetry defines APIs, SDKs, semantic conventions and a collection pipeline for traces, metrics and logs. Head sampling makes an early trace-level decision; tail sampling can use completed trace outcomes but requires buffering and routing consistency.",
  "architecture": "The SDK creates traces and propagates context; an export pipeline forwards sampled traces. The lab contrasts seeded head sampling with an illustrative error-prioritizing policy.",
  "example": "In the illustrative telemetry ingestion cost control scenario, the baseline computation produces kept: 0; keptErrors: 0; keptBytes: 0. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "Kept bytes = sum(bytes of selected traces); sampled trace fraction = selected / total. Deterministic seeded sampling is illustrative, not the OTel SDK algorithm.",
  "code": "from opentelemetry.sdk.trace import TracerProvider\nfrom opentelemetry.sdk.trace.sampling import TraceIdRatioBased\nprovider = TracerProvider(sampler=TraceIdRatioBased(0.1))",
  "failure": "The alternate scenario changes policy. The calculated outcome becomes kept: 2; keptErrors: 2; keptBytes: 5000. Retain error traces. Compare kept bytes and errors and explain why the sampled population no longer estimates error prevalence without correction. Preserve parent sampling decisions, avoid sensitive attributes, bound collector queues and monitor dropped telemetry. Tail sampling can bias estimates of error prevalence.",
  "production": "Preserve parent sampling decisions, avoid sensitive attributes, bound collector queues and monitor dropped telemetry. Tail sampling can bias estimates of error prevalence.",
  "assessment": "Retain error traces. Compare kept bytes and errors and explain why the sampled population no longer estimates error prevalence without correction. Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for opentelemetry and trace sampling; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://opentelemetry.io/docs/concepts/signals/"
  ],
  "choices": {
    "policy": [
      "head",
      "errors"
    ]
  },
  "language": "python"
};
