export default {
  "id": "multi-model-serving",
  "topic": "Serving",
  "title": "Multi-model serving",
  "curriculumConcept": "multi-model serving",
  "scenario": "Shared inference host",
  "fundamentals": "A shared model server loads models on demand. Memory pressure causes eviction; cold loads increase latency.",
  "architecture": "An inference gateway resolves an immutable model version. A resident cache holds warm models; a miss causes loading and may evict the least-recently-used entry. Capacity here counts equal-sized models rather than bytes.",
  "example": "In the illustrative shared inference host scenario, the baseline computation produces hits: 1; hitRate: 0.1667; p95: 100. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "cache hit rate = hits / requests; total residency must remain within capacity.",
  "code": "if model_id not in cache:\n    cache.load(model_id)\nreturn cache[model_id].predict(x)",
  "failure": "The alternate scenario changes capacity. The calculated outcome becomes hits: 0; hitRate: 0; p95: 100. Reduce capacity. Identify the exact request causing each eviction and explain why p95 may remain unchanged. Choose eviction policies with tenant isolation, warm critical models and monitor load failures. This lab uses LRU with equal-sized models.",
  "production": "Choose eviction policies with tenant isolation, warm critical models and monitor load failures. This lab uses LRU with equal-sized models.",
  "assessment": "Reduce capacity. Identify the exact request causing each eviction and explain why p95 may remain unchanged. Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for multi-model serving; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/docs/user_guide/batcher.html"
  ],
  "choices": {},
  "language": "python"
};
