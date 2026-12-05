export default {
  "id": "automated-remediation",
  "topic": "Emerging",
  "title": "Bounded automated remediation",
  "curriculumConcept": "remediation",
  "scenario": "Inference health controller",
  "fundamentals": "Automated remediation is a bounded control loop that converts verified operational symptoms into predefined low-risk actions. It must not become an unlimited retry loop.",
  "architecture": "Observe the SLI, require sustained breach, check authorization and action budget, execute an approved action, and verify the outcome before further intervention.",
  "example": "Errors rise above 5% in two successive windows. An authorized, single-action controller emits one remediation decision at window index 2. Removing approval generates no action and escalates repeated violations. Subsequent health metrics are supplied independently. This is synthetic instructional data.",
  "math": "Action allowed when consecutive breaches ≥ N, authorization holds, action count < budget and cooldown elapsed.",
  "code": "if sustained_breach and approved and budget_remaining and cooldown_elapsed:\n    execute_allowlisted_action()\nelse:\n    escalate_if_needed()",
  "failure": "Removing approval prevents all remediation and escalates sustained breaches. The provided error series is exogenous; actions do not imply that recovery occurred.",
  "production": "Use idempotent actions, locking, audit events, cooldown, escalation and post-action verification; restrict privileges to the intended resource.",
  "assessment": "Which actions are safe to automate, and which need human authorization?",
  "experiment": "Change the parameters of bounded automated remediation and compare the computed outcomes. No external infrastructure is contacted.",
  "references": [
    "https://sre.google/sre-book/addressing-cascading-failures/",
    "https://docs.cloud.google.com/architecture/framework/perspectives/ai-ml/reliability"
  ],
  "choices": {},
  "language": "python"
};
