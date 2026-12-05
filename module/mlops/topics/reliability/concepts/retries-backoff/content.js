export default {
  "id": "retries-backoff",
  "topic": "Reliability",
  "title": "Retries and exponential backoff",
  "curriculumConcept": "retries",
  "scenario": "Transient feature-store timeout",
  "fundamentals": "Transient errors may be retried; permanent validation failures should fail immediately. Retries amplify load unless bounded by attempts, time and a shared retry budget.",
  "architecture": "Classify errors, allocate a deadline, use full jitter, and stop when the next attempt cannot fit. Retry at one layer only; make writes idempotent.",
  "example": "The first two attempts fail; with a 100 ms base, 800 ms cap and seeded full jitter, three 50 ms attempts finish after 355 ms. Reduce the deadline to 120 ms: the next attempt no longer fits. The measured time includes sleeps and completed calls, not the unused deadline. This is synthetic instructional data.",
  "math": "Delay bound for retry k = min(cap, base × 2^(k−1)); actual delay is uniform from zero to that bound.",
  "code": "import random\nwait = random.uniform(0, min(cap, base * 2**retry_index))\nif remaining_seconds >= wait + attempt_timeout:\n    retry_after(wait)",
  "failure": "The shortened deadline prevents a third attempt even though its supplied outcome is successful. Never ignore the original request deadline.",
  "production": "Instrument retries per original request and retry-induced QPS. A circuit breaker limits retries during persistent outages.",
  "assessment": "Why can three nested retrying services create 27 attempts? How would you test deadline propagation?",
  "experiment": "Change the parameters of retries and exponential backoff and compare the computed outcomes. No external infrastructure is contacted.",
  "references": [
    "https://docs.aws.amazon.com/wellarchitected/2022-03-31/framework/rel_mitigate_interaction_failure_limit_retries.html",
    "https://sre.google/sre-book/addressing-cascading-failures/"
  ],
  "choices": {},
  "language": "python"
};
