export default {
  "id": "prefect",
  "topic": "Orchestration",
  "title": "Prefect",
  "curriculumConcept": "Prefect",
  "scenario": "Reactive model refresh flow",
  "fundamentals": "Prefect uses Python flows and tasks with tracked execution states. Ordinary Python control flow can determine which tasks run; tasks can be retried, cached and submitted concurrently. Deployments describe how and when flows run; work pools and workers connect scheduled runs to execution infrastructure. Distinguish a flow retry from a task retry and distinguish concurrency from actual parallel execution.",
  "architecture": "A deployment is queued for a work pool; a worker claims it and starts the flow. The flow reads drift metrics and dynamically branches into retraining or a no-op notification. Tasks transition through running, completed, awaiting retry and failed states. Retry delays and limits bound recovery; a missing worker leaves a deployment queued.",
  "example": "A fraud model refresh flow receives a drift score. The simulated flow creates a training task only when the threshold is met, retries a transient first training failure with configured delay, and evaluates successful output. A paused or unavailable worker prevents execution.",
  "math": "Execute retraining if drift ≥ threshold. With transient failures f and allowed retries r, success is possible when f ≤ r; attempts are bounded by r+1. Simulated retry delay for attempt j is d·2ʲ after a failure, plus task duration; this is a configured teaching policy, not Prefect’s default.",
  "code": "from prefect import flow, task\n@task(retries=2, retry_delay_seconds=10)\ndef train():\n    return \"candidate-model\"\n@flow\ndef refresh(drift: float, threshold: float = .2):\n    if drift >= threshold:\n        return train()\n    return \"no refresh required\"\nrefresh(.25)",
  "failure": "When no worker is polling the correct pool, a scheduled deployment can remain late. When retries are exhausted, propagate failure instead of emitting a false success notification. The alternate animation removes the available retry, demonstrating the final failed state. Make training and artifact writes idempotent across attempts.",
  "production": "Use work pools for infrastructure-specific runtime settings and queues for priority. Distinguish transient from permanent failures and configure retry conditions. Apply concurrency limits to shared external systems, persist results where required, use secure blocks or environment injection, and monitor late flows and task-state transitions.",
  "assessment": "Q: Why is a Prefect flow useful for data-dependent logic? A: Python control flow can determine the runtime task graph. Exercise: lower drift to avoid retraining, disable the worker, and configure two failures. Identify which state requires an infrastructure fix rather than task retry.",
  "experiment": "Change drift, retraining threshold, worker availability, transient failures and retry delay.",
  "references": [
    "https://docs.prefect.io/v3/concepts/tasks",
    "https://docs.prefect.io/v3/concepts/states",
    "https://docs.prefect.io/v3/concepts/workers"
  ],
  "choices": {},
  "language": "python"
};
