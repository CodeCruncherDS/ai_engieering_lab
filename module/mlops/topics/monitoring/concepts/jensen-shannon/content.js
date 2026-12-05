export default {
  "id": "jensen-shannon",
  "topic": "Monitoring",
  "title": "Jensen–Shannon divergence",
  "curriculumConcept": "Jensen–Shannon divergence",
  "scenario": "Categorical feature distribution",
  "fundamentals": "Jensen–Shannon divergence measures discrepancy between two probability distributions through their midpoint. Unlike KL divergence it is symmetric and finite even for disjoint supports. Its square root is a metric.",
  "architecture": "Align categories, normalize counts, construct the midpoint distribution and calculate both directional divergences with zero-mass terms omitted.",
  "example": "In the illustrative categorical feature distribution scenario, the baseline computation produces divergence: 0.573534; distance: 0.75732; alert: true. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "With log base 2, JS(P,Q) = 0.5 KL(P||M)+0.5 KL(Q||M), M=(P+Q)/2, range [0,1]. Zero-mass terms contribute zero.",
  "code": "from scipy.spatial.distance import jensenshannon\njs = jensenshannon(p, q, base=2) ** 2",
  "failure": "The alternate scenario changes current. The calculated outcome becomes divergence: 0; distance: 0; alert: false. Compare identical distributions, then disjoint distributions. Explain the difference between Jensen–Shannon divergence and distance. Align categories, preserve unknown and missing buckets, choose meaningful thresholds and distinguish divergence from the square-root distance returned by SciPy.",
  "production": "Align categories, preserve unknown and missing buckets, choose meaningful thresholds and distinguish divergence from the square-root distance returned by SciPy.",
  "assessment": "Compare identical distributions, then disjoint distributions. Explain the difference between Jensen–Shannon divergence and distance. Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for jensen–shannon divergence; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://docs.scipy.org/doc/scipy/reference/generated/scipy.spatial.distance.jensenshannon.html"
  ],
  "choices": {},
  "language": "python"
};
