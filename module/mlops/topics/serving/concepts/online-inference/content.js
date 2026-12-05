export default {
  "id": "online-inference",
  "topic": "Serving",
  "title": "Online inference",
  "curriculumConcept": "online",
  "scenario": "Fraud scoring API",
  "fundamentals": "Online inference returns a prediction within a request deadline. Queueing delay grows when requests arrive faster than replicas can serve them.",
  "architecture": "A gateway authenticates and validates the request, a bounded queue admits work, replicas fetch features and score, and response deadlines cap the end-to-end path. Track rejected requests separately from successful latency.",
  "example": "In the illustrative fraud scoring api scenario, the baseline computation produces completed: 8; dropped: 0; p95: 6; makespan: 13. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "Latency = queue wait + service time; p95 is nearest-rank sample quantile.",
  "code": "prediction = model.predict(validated_features)\nreturn {\"score\": float(prediction[0])}",
  "failure": "The alternate scenario changes workers, queueLimit. The calculated outcome becomes completed: 4; dropped: 4; p95: 6; makespan: 12. Reduce replicas and queue capacity. Why can p95 among successful requests hide overload when rejected requests increase? Bound queues, use deadlines and overload rejection; a deterministic service-time model excludes network jitter and cold starts.",
  "production": "Bound queues, use deadlines and overload rejection; a deterministic service-time model excludes network jitter and cold starts.",
  "assessment": "Reduce replicas and queue capacity. Why can p95 among successful requests hide overload when rejected requests increase? Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for online inference; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://kserve.github.io/website/docs/reference/crd-api"
  ],
  "choices": {},
  "language": "python"
};
