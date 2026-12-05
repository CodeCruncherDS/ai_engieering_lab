export default {
  "id": "capacity-planning",
  "topic": "Infrastructure",
  "title": "Inference capacity and headroom",
  "curriculumConcept": "capacity planning",
  "scenario": "Peak-hour model endpoint",
  "fundamentals": "Capacity planning translates peak traffic and measured sustainable throughput into replica count. Target utilization below saturation absorbs bursts, and fault tolerance requires spare capacity.",
  "architecture": "Estimate request rate, benchmark per-replica throughput under the latency target, divide demand by target effective capacity, add failed-replica reserve, and compare against cost budget.",
  "example": "In the illustrative peak-hour model endpoint scenario, the baseline model computes replicas: 11; hourlyCost: 7.7; withinBudget: true; afterLossUtilization: 0.8. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Required replicas=ceil(peakRPS/(rpsPerReplica×utilization))+failureReserve; modeled hourly cost=replicas×hourly rate.",
  "code": "from math import ceil\nreplicas = ceil(peak_rps / (benchmarked_rps * target_utilization)) + failure_reserve",
  "failure": "The alternate raises demand; the cost exceeds the planned budget. Lowering utilization target increases headroom but also cost.",
  "production": "Use measured latency curves, autoscaler startup time, traffic distributions and load tests. Do not assume linear scaling when downstream services bottleneck.",
  "assessment": "Calculate N−1 capacity and the hourly cost. What changes when the feature store is shared and cannot scale?",
  "experiment": "Edit the inputs for inference capacity and headroom; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/"
  ],
  "choices": {},
  "language": "python"
};
