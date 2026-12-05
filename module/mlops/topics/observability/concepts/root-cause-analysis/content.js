export default {
  "id": "root-cause-analysis",
  "topic": "Observability",
  "title": "Root-cause analysis through dependency evidence",
  "curriculumConcept": "root-cause analysis",
  "scenario": "Feature service outage cascade",
  "fundamentals": "Root-cause analysis combines topology, temporal order and direct failure evidence. Downstream errors may be symptoms of upstream dependency failures. Correlation proposes hypotheses rather than proving cause.",
  "architecture": "Construct service dependency edges from upstream to downstream, mark failing services, traverse ancestors and identify failing nodes with no observed failing ancestor as hypotheses.",
  "example": "In the illustrative feature service outage cascade scenario, the baseline computation produces candidateRoots: [\"database\"]; affected: 4. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "For each failing node, traverse failed dependency ancestors; a failing node with no known failing ancestor is a candidate root.",
  "code": "# Follow dependency edges from affected service to failing upstream services.\nfor parent in dependencies[service]:\n    inspect_health(parent)",
  "failure": "The alternate scenario changes nodes. The calculated outcome becomes candidateRoots: [\"model\"]; affected: 2. Change which upstream services are failing. Explain why the candidate root is not proven cause and how missing telemetry could alter the result. Validate hypotheses with traces, deployment history, dependency health and controlled mitigation. Missing telemetry or shared dependencies can invalidate the candidate list.",
  "production": "Validate hypotheses with traces, deployment history, dependency health and controlled mitigation. Missing telemetry or shared dependencies can invalidate the candidate list.",
  "assessment": "Change which upstream services are failing. Explain why the candidate root is not proven cause and how missing telemetry could alter the result. Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for root-cause analysis through dependency evidence; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://opentelemetry.io/docs/concepts/signals/"
  ],
  "choices": {},
  "language": "python"
};
