export default {
  "id": "fault-tolerance",
  "topic": "Reliability",
  "title": "Redundancy and N−1 capacity",
  "curriculumConcept": "fault tolerance",
  "scenario": "Multi-zone inference replicas",
  "fundamentals": "Redundancy protects against component failures only when replicas are distributed across independent failure domains with enough remaining capacity.",
  "architecture": "Spread workloads across zones and isolate dependencies. Route to healthy replicas, reserve capacity, and verify the system under failure rather than merely counting replicas.",
  "example": "Three zones hold 3, 3, and 2 replicas. Losing the second zone leaves five replicas. At 100 requests/s each, capacity is 500 requests/s against demand of 450. Losing both larger zones leaves 200 requests/s and 250 unserved. This is synthetic instructional data.",
  "math": "Available capacity = sum(healthy replicas) × measured sustainable throughput per replica.",
  "code": "remaining_capacity = sum(healthy_replicas) * measured_rps\nassert remaining_capacity >= peak_demand",
  "failure": "Losing two zones reduces available throughput below demand. Shared dependencies can invalidate the independence assumption.",
  "production": "Use topology spread, disruption budgets, realistic load testing and shared dependency health checks. A PDB does not prevent involuntary outages.",
  "assessment": "Calculate the minimum replicas per zone to sustain the peak after losing any one zone.",
  "experiment": "Change the parameters of redundancy and n−1 capacity and compare the computed outcomes. No external infrastructure is contacted.",
  "references": [
    "https://docs.cloud.google.com/architecture/framework/perspectives/ai-ml/reliability",
    "https://sre.google/sre-book/addressing-cascading-failures/"
  ],
  "choices": {},
  "language": "python"
};
