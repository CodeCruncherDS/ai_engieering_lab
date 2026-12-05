export default {
  "id": "kubernetes-scheduling",
  "topic": "Infrastructure",
  "title": "Kubernetes pod placement",
  "curriculumConcept": "Kubernetes",
  "scenario": "Inference replicas on a shared cluster",
  "fundamentals": "Kubernetes schedules Pods using declared requests and node constraints, rather than observed CPU consumption. A Pod requesting too much capacity remains pending. Limits constrain runtime usage and are not the same as reservations.",
  "architecture": "Submit Pods with CPU/memory requests, filter nodes by capacity, select a feasible node, account for allocated requests and reconcile desired replicas. Real scheduling also considers topology, taints, affinity and priorities.",
  "example": "In the illustrative inference replicas on a shared cluster scenario, the baseline model computes scheduled: 5; pending: 0. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "For each node, remaining CPU and memory must cover a Pod request. The lab uses deterministic first-fit placement, not the Kubernetes scoring algorithm.",
  "code": "resources:\n  requests:\n    cpu: \"500m\"\n    memory: \"1Gi\"\n  limits:\n    memory: \"2Gi\"",
  "failure": "The alternate replica count exceeds aggregate placement capacity. Some Pods remain pending even when CPU and memory appear available on different nodes.",
  "production": "Set requests from profiling, use readiness probes, autoscaling and topology spread. Inspect scheduling events and node allocatable resources rather than just capacity.",
  "assessment": "Explain why aggregate free CPU and memory are insufficient to guarantee placement. Demonstrate fragmentation with two different node shapes.",
  "experiment": "Edit the inputs for kubernetes pod placement; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/"
  ],
  "choices": {},
  "language": "yaml"
};
