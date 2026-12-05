export default {
  "id": "dynamic-batching",
  "topic": "Serving",
  "title": "Dynamic batching",
  "curriculumConcept": "dynamic batching",
  "scenario": "GPU image classification",
  "fundamentals": "Collect compatible requests up to a maximum batch size or queue-delay deadline; a batch shares launch overhead.",
  "architecture": "Compatible arrivals enter a FIFO queue. The dispatcher closes a batch on capacity or delay, then waits for the inference instance. One kernel launch processes all admitted items and responses are demultiplexed by request ID.",
  "example": "In the illustrative gpu image classification scenario, the baseline computation produces batches: 3; p95: 9; throughput: 0.2963. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "dispatch = min(first arrival + max wait, arrival of final full-batch item), subject to GPU availability.",
  "code": "dynamic_batching {\n  max_queue_delay_microseconds: 1000\n}",
  "failure": "The alternate scenario changes maxWait, maxBatch. The calculated outcome becomes batches: 2; p95: 19; throughput: 0.2424. Increase the batch capacity and waiting deadline. Compare p95 and throughput; explain why batching is not always a throughput improvement at low arrivals. Measure queue delay and tail latency; isolate incompatible shapes and enforce deadline budgets.",
  "production": "Measure queue delay and tail latency; isolate incompatible shapes and enforce deadline budgets.",
  "assessment": "Increase the batch capacity and waiting deadline. Compare p95 and throughput; explain why batching is not always a throughput improvement at low arrivals. Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for dynamic batching; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/docs/user_guide/batcher.html"
  ],
  "choices": {},
  "language": "protobuf"
};
