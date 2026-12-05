export default {
  "id": "autoscaling",
  "topic": "Optimization",
  "title": "Horizontal autoscaling and stabilization",
  "curriculumConcept": "autoscaling",
  "scenario": "Bursty model serving",
  "fundamentals": "An autoscaler reconciles observed demand against target capacity. A target below saturation provides headroom; stabilization reduces downscale oscillations.",
  "architecture": "Measure demand, compute desired replicas, clamp limits, and stabilize downscale. The model assumes new replicas become available in the following interval, not instantly.",
  "example": "At 310 RPS, replicas sustaining 100 RPS each at a 70% target require ceil(310/70)=5 replicas. The downscale window retains higher recent recommendations as demand falls. Restricting the maximum to three causes unmet demand during the spike. This is synthetic instructional data.",
  "math": "Desired = ceil(demand / (capacity per replica × target utilization)); scale-down uses the maximum recent recommendation.",
  "code": "desired = ceil(observed_rps / (replica_rps * target))\ndesired = min(max_replicas, max(min_replicas, desired))",
  "failure": "A small replica ceiling caps growth even when demand exceeds capacity. Startup delay can cause losses before scale-up completes.",
  "production": "Use measured throughput under latency objectives; Kubernetes HPA has tolerance, missing-metric and readiness handling not reproduced here. Coordinate cluster capacity and model warmup.",
  "assessment": "Why does scaling on CPU alone fail for some GPU inference workloads?",
  "experiment": "Change the parameters of horizontal autoscaling and stabilization and compare the computed outcomes. No external infrastructure is contacted.",
  "references": [
    "https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/"
  ],
  "choices": {},
  "language": "python"
};
