export default {
  "id": "graceful-degradation",
  "topic": "Reliability",
  "title": "Graceful degradation and safe fallbacks",
  "curriculumConcept": "graceful degradation",
  "scenario": "Recommendation service feature outage",
  "fundamentals": "Degradation preserves essential functionality while giving up nonessential quality or features. Fallbacks must be safe for the specific decision context.",
  "architecture": "Use an explicit primary, approved cached or simpler model, then reject requests that cannot safely be fulfilled. Tag every fallback response for monitoring.",
  "example": "Of 1,000 requests, 700 use the primary path, 250 use an approved fallback, and 50 are rejected. The illustrative quality score among served requests is 0.862105. Without fallback, coverage falls to 70%; the remaining quality score is not evidence that the outage improved the service. This is synthetic instructional data.",
  "math": "Coverage = served / total. Illustrative quality among served = weighted mean of primary and fallback scores; this is not a causal performance estimate.",
  "code": "if primary_healthy and primary_capacity_available:\n    return primary.predict(x)\nif fallback_approved and fallback_available:\n    return fallback.predict(x)\nraise ServiceUnavailable()",
  "failure": "Disabling the fallback lowers coverage but may be required for regulated or safety-critical decisions. Never silently fabricate model output.",
  "production": "Enforce freshness, eligibility and quality limits; track degraded-mode rates separately and set a maximum duration.",
  "assessment": "Which features could a recommendation endpoint omit safely, and which cannot be omitted from a fraud model?",
  "experiment": "Change the parameters of graceful degradation and safe fallbacks and compare the computed outcomes. No external infrastructure is contacted.",
  "references": [
    "https://sre.google/sre-book/addressing-cascading-failures/",
    "https://docs.cloud.google.com/architecture/framework/perspectives/ai-ml/reliability"
  ],
  "choices": {},
  "language": "python"
};
