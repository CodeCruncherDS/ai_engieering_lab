export default {
  "id": "cost-attribution",
  "topic": "Optimization",
  "title": "Shared-cost attribution",
  "curriculumConcept": "cost attribution",
  "scenario": "Multi-team ML platform",
  "fundamentals": "Shared-cost attribution distributes common platform expense using a documented driver such as measured usage. It is an accounting policy, not proof of causal resource consumption.",
  "architecture": "Identify direct expenses and a shared pool, choose a measurable allocation weight, normalize weights and allocate the pool. Reconcile against total billing.",
  "example": "Three teams incur 900 units of direct costs. Distribute a 600-unit shared pool by weights 60/30/10: allocate 360, 180 and 60. The resulting costs are 660, 680 and 160; the total remains 1,500 even when weights change. This is synthetic instructional data.",
  "math": "Allocation_i = shared pool × weight_i / sum(weights); sum allocated costs equals total, subject to currency rounding.",
  "code": "for team in teams:\n    allocated[team] = shared_cost * weights[team] / sum(weights.values())",
  "failure": "Changing the usage driver shifts charges despite identical total cost. Zero total weight must not produce NaN or arbitrary allocations.",
  "production": "Separate unattributed expenses, use consistent tags and time windows, and document rounding and shared idle-capacity treatment.",
  "assessment": "Compare allocation by requests, GPU-seconds and revenue. Which incentives does each create?",
  "experiment": "Change the parameters of shared-cost attribution and compare the computed outcomes. No external infrastructure is contacted.",
  "references": [
    "https://www.finops.org/framework/"
  ],
  "choices": {},
  "language": "python"
};
