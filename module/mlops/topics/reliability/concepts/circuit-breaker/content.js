export default {
  "id": "circuit-breaker",
  "topic": "Reliability",
  "title": "Circuit breaker state transitions",
  "curriculumConcept": "circuit breakers",
  "scenario": "Unavailable inference dependency",
  "fundamentals": "A circuit breaker rejects calls while a dependency is unhealthy. Closed allows normal traffic; open rejects; half-open probes recovery.",
  "architecture": "Track consecutive failures, transition to open, wait a cooldown, allow a limited probe, then close on success or reopen on failure.",
  "example": "Two failed dependency calls open the circuit. The next request is blocked without calling the backend. After the cooldown, the half-open probe succeeds and normal traffic resumes. The baseline permits six calls and blocks one. This is synthetic instructional data.",
  "math": "The teaching model opens after N consecutive failures and permits a single probe after C request-time steps.",
  "code": "if breaker.is_open():\n    return fallback_or_503()\ntry:\n    result = dependency_call()\n    breaker.record_success()\nexcept TimeoutError:\n    breaker.record_failure()\n    raise",
  "failure": "Increasing the failure threshold delays opening and exposes more requests to dependency errors. The cooldown is simulated in steps, not wall-clock time.",
  "production": "Use time-windowed metrics, bounded concurrent half-open probes, timeouts and per-dependency breakers; avoid one shared breaker for unrelated tenants.",
  "assessment": "Contrast a breaker with a retry policy and a rate limiter.",
  "experiment": "Change the parameters of circuit breaker state transitions and compare the computed outcomes. No external infrastructure is contacted.",
  "references": [
    "https://sre.google/sre-book/addressing-cascading-failures/",
    "https://docs.cloud.google.com/architecture/framework/perspectives/ai-ml/reliability"
  ],
  "choices": {},
  "language": "python"
};
