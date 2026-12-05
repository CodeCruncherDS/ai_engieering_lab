export default {
  "id": "concept-drift",
  "topic": "Monitoring",
  "title": "Concept drift",
  "curriculumConcept": "concept drift",
  "scenario": "Fraud probability shift by risk segment",
  "fundamentals": "Concept drift changes P(Y|X), the target relationship given inputs. Compare labelled outcomes conditional on the same feature segment; aggregate changes alone cannot distinguish covariate shift from conditional change.",
  "architecture": "Join mature labels to the original feature segment and prediction event; estimate conditional outcome rates for each fixed segment and weight changes using reference segment proportions.",
  "example": "In the illustrative fraud probability shift by risk segment scenario, the baseline computation produces conditionalGap: 0.15; alert: true. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "Within segment k, rate = positives / labelled count; weighted gap = sum(reference segment mass × |new rate − old rate|).",
  "code": "rates = df.groupby([\"window\", \"segment\"])[\"label\"].mean()\n# Compare conditional rates on a fixed segment taxonomy.",
  "failure": "The alternate scenario changes current. The calculated outcome becomes conditionalGap: 0.01; alert: false. Reduce conditional changes. Explain why a stable P(X) does not guarantee stable P(Y|X). Use comparable labels, account for label lag and selection bias, require sample support and avoid attributing all conditional shifts to causation.",
  "production": "Use comparable labels, account for label lag and selection bias, require sample support and avoid attributing all conditional shifts to causation.",
  "assessment": "Reduce conditional changes. Explain why a stable P(X) does not guarantee stable P(Y|X). Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for concept drift; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://docs.scipy.org/doc/scipy/reference/stats.html"
  ],
  "choices": {},
  "language": "python"
};
