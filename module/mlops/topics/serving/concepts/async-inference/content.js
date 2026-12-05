export default {
  "id": "async-inference",
  "topic": "Serving",
  "title": "Asynchronous inference",
  "curriculumConcept": "async",
  "scenario": "Document processing queue",
  "fundamentals": "Acknowledge durable job submission before inference; workers publish results to a durable store. At-least-once delivery requires idempotency.",
  "architecture": "Submission service persists job ID and payload pointer; broker leases jobs to workers; result writes are idempotent; unsuccessful jobs exhaust a retry budget and enter a dead-letter queue.",
  "example": "In the illustrative document processing queue scenario, the baseline computation produces completed: 12; deadLetter: 0; attempts: 15; makespan: 12. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "attempts = successful jobs + failed first attempts + retries; backlog = accepted minus completed.",
  "code": "if not result_store.exists(job.id):\n    result_store.put(job.id, model.predict(job.data))\nqueue.ack(job)",
  "failure": "The alternate scenario changes retries. The calculated outcome becomes completed: 9; deadLetter: 3; attempts: 12; makespan: 8. Disable retries. Explain the difference between attempts, unique jobs and dead-letter count. Use dead-letter queues, retry budgets, visibility timeouts and idempotency keys; do not acknowledge before durable result write.",
  "production": "Use dead-letter queues, retry budgets, visibility timeouts and idempotency keys; do not acknowledge before durable result write.",
  "assessment": "Disable retries. Explain the difference between attempts, unique jobs and dead-letter count. Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for asynchronous inference; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://kserve.github.io/website/docs/reference/crd-api"
  ],
  "choices": {},
  "language": "python"
};
