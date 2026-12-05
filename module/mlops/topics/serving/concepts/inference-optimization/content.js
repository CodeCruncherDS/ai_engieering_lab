export default {
  "id": "inference-optimization",
  "topic": "Serving",
  "title": "Inference optimization",
  "curriculumConcept": "inference optimization",
  "scenario": "Transformer latency budget",
  "fundamentals": "A roofline estimate bounds compute time and memory-transfer time; precision may change storage and effective throughput.",
  "architecture": "Profile the graph, measure arithmetic intensity, compare hardware compute and memory bandwidth limits, and validate precision/backend changes against an independent accuracy and latency budget.",
  "example": "In the illustrative transformer latency budget scenario, the baseline computation produces lowerBoundMs: 2.5; bottleneck: \"memory\". Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "lower bound milliseconds = 1000 × max(FLOPs / FLOPs per second, bytes / bandwidth).",
  "code": "with torch.inference_mode():\n    output = model(inputs)",
  "failure": "The alternate scenario changes gbps. The calculated outcome becomes lowerBoundMs: 10; bottleneck: \"memory\". Reduce bandwidth while keeping peak compute fixed. Explain the roofline bound and why actual latency can be higher. Benchmark kernels, numerical accuracy and end-to-end latency. The roofline is a lower bound, not measured speed.",
  "production": "Benchmark kernels, numerical accuracy and end-to-end latency. The roofline is a lower bound, not measured speed.",
  "assessment": "Reduce bandwidth while keeping peak compute fixed. Explain the roofline bound and why actual latency can be higher. Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for inference optimization; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/docs/user_guide/batcher.html"
  ],
  "choices": {},
  "language": "python"
};
