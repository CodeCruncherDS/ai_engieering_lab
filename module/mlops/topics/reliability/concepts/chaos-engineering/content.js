export default {
  "id": "chaos-engineering",
  "topic": "Reliability",
  "title": "Bounded chaos experiments",
  "curriculumConcept": "chaos engineering",
  "scenario": "Staging worker failure rehearsal",
  "fundamentals": "Chaos engineering tests a falsifiable steady-state hypothesis by introducing controlled faults. Start in staging with a limited blast radius and automatic abort.",
  "architecture": "Define baseline SLI, fault scope, experiment window, stop condition and recovery action. Inject only while guards hold; restore the normal state immediately after a violation.",
  "example": "A 600 RPS staging service loses 150 RPS of capacity for two windows. Peak demand is 450 RPS, so no work is dropped. Removing 400 RPS instead drops half of the first affected window and triggers immediate abort for subsequent windows. This is synthetic instructional data.",
  "math": "Drop fraction = max(0, demand − capacity) / demand; abort when the active interval exceeds the limit.",
  "code": "if staging and approved and steady_state_ok:\n    inject_bounded_fault()\n    if error_rate > abort_limit:\n        restore_normal_state()",
  "failure": "The alternate removes too much capacity, triggers abort and restores capacity for later windows. This is a simulation, not actual fault injection.",
  "production": "Use synthetic traffic first, explicit authorization, bounded duration, observability and verified restoration. Never run unapproved destructive experiments.",
  "assessment": "Write a steady-state hypothesis for an inference service and specify a measurable stop condition.",
  "experiment": "Change the parameters of bounded chaos experiments and compare the computed outcomes. No external infrastructure is contacted.",
  "references": [
    "https://sre.google/sre-book/addressing-cascading-failures/",
    "https://docs.cloud.google.com/architecture/framework/perspectives/ai-ml/reliability"
  ],
  "choices": {},
  "language": "python"
};
