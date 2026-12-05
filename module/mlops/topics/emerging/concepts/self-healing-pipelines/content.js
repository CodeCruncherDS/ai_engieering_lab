export default {
  "id": "self-healing-pipelines",
  "topic": "Emerging",
  "title": "Checkpoint-aware pipeline repair",
  "curriculumConcept": "self-healing pipelines",
  "scenario": "Failed feature materialization DAG",
  "fundamentals": "Self-healing pipelines attempt recovery using known dependency structure and durable outputs rather than restarting everything indiscriminately. Downstream artifacts derived from invalid inputs must be invalidated.",
  "architecture": "Identify failed task, traverse downstream dependencies, preserve validated unaffected artifacts, compute repair scope and gate it on a recovery budget.",
  "example": "Extract is a valid cached upstream task; features fails. The repair set contains features, train, evaluate and publish. Four required tasks fit a budget of five, but not a budget of two. A real orchestrator must order and execute the admitted plan. This is synthetic instructional data.",
  "math": "Repair set = failed node union all reachable downstream nodes. Admit only if size is within the configured bound.",
  "code": "repair = {failed} | downstream_descendants(graph, failed)\nif len(repair) <= repair_budget:\n    submit_repair_plan(repair)",
  "failure": "A smaller repair budget blocks the plan. Reachability alone is not a topological execution schedule; an orchestrator must validate dependencies and order tasks.",
  "production": "Verify artifact identity and freshness; detect cycles, use locks and idempotent commits, quarantine non-retryable data failures and escalate repeated failure.",
  "assessment": "Why must a downstream model be invalidated if its upstream feature artifact changes?",
  "experiment": "Change the parameters of checkpoint-aware pipeline repair and compare the computed outcomes. No external infrastructure is contacted.",
  "references": [
    "https://docs.cloud.google.com/architecture/framework/perspectives/ai-ml/reliability",
    "https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning/"
  ],
  "choices": {},
  "language": "python"
};
