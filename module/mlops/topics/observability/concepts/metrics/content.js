export default {
  "id": "metrics",
  "topic": "Observability",
  "title": "Metrics and latency histograms",
  "curriculumConcept": "metrics",
  "scenario": "Inference service instrumentation",
  "fundamentals": "Counters accumulate events and may reset after process restart; gauges represent instantaneous values; histograms aggregate observations into buckets. Tail latency should be computed from observations or an appropriate histogram quantile, not averages of per-instance percentiles.",
  "architecture": "Each request records latency into a histogram and increments a counter; an exporter emits aggregate telemetry. The lab derives exact sample quantiles and cumulative buckets.",
  "example": "In the illustrative inference service instrumentation scenario, the baseline computation produces requestRate: 1; p50: 18; p95: 200; p99: 200. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "Request rate = counter increase / elapsed seconds; nearest-rank p95 = sorted[ceil(0.95N)−1]. Histogram bucket counts are cumulative.",
  "code": "requests_total.inc()\nrequest_duration_seconds.observe(elapsed)\nqueue_depth.set(depth)",
  "failure": "The alternate scenario changes latencies. The calculated outcome becomes requestRate: 1; p50: 18; p95: 50; p99: 50. Replace the slowest observations. Calculate the new p95 and explain why averaging quantiles across replicas is incorrect. Keep bounded labels, use reset-aware rate queries, consistent buckets and aggregate counts across replicas. Sample quantiles here are exact nearest-rank, not Prometheus interpolated histogram quantiles.",
  "production": "Keep bounded labels, use reset-aware rate queries, consistent buckets and aggregate counts across replicas. Sample quantiles here are exact nearest-rank, not Prometheus interpolated histogram quantiles.",
  "assessment": "Replace the slowest observations. Calculate the new p95 and explain why averaging quantiles across replicas is incorrect. Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for metrics and latency histograms; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://prometheus.io/docs/concepts/metric_types/"
  ],
  "choices": {},
  "language": "python"
};
