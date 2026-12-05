export default {
  "id": "argo",
  "topic": "Orchestration",
  "title": "Argo Workflows",
  "curriculumConcept": "Argo",
  "scenario": "Parallel batch model benchmarking",
  "fundamentals": "Argo Workflows is a Kubernetes-native controller for container-based workflows expressed as custom resources. Templates describe tasks; DAG dependencies allow independent tasks to run concurrently. Workflows may use steps, DAGs, retries, artifact repositories, synchronization and resource templates. Unlike a deployment controller, Argo Workflows manages finite execution jobs.",
  "architecture": "A workflow controller reconciles workflow state and creates pods for ready tasks. Kubernetes schedules pods subject to CPU/GPU quotas and affinity. A parallelism limit bounds active pods; a semaphore can protect a shared resource across workflows or templates. Artifacts pass via declared inputs and outputs and are persisted in configured storage.",
  "example": "Benchmark multiple model candidates in parallel after a setup step, then aggregate successful benchmarks. The lab computes a DAG schedule with worker slots capped by both workflow parallelism and a shared benchmark semaphore. Changing the semaphore or number of parallel branches reveals resource contention; a failed branch blocks aggregation by default in this simplified model.",
  "math": "For K equal-duration independent benchmark tasks and capacity C, ideal waves = ceil(K/C). Total time = setup + waves·benchmarkDuration + aggregation, when durations are equal and all succeed. The lab uses a general dependency scheduler for uneven timings and optional retries.",
  "code": "apiVersion: argoproj.io/v1alpha1\nkind: Workflow\nmetadata:\n  generateName: benchmark-\nspec:\n  entrypoint: bench\n  parallelism: 2\n  templates:\n  - name: bench\n    dag:\n      tasks:\n      - name: a\n        template: worker\n      - name: b\n        template: worker\n  - name: worker\n    container:\n      image: alpine:3.20\n      command: [sh, -c]\n      args: [\"echo benchmark\"]",
  "failure": "Unbounded fan-out may exceed GPU quota or overwhelm a registry. Use resource requests and synchronization; recover only idempotent tasks. The alternate sequence tightens the semaphore, serializing benchmark pods and increasing completion time. In production, semaphore scope differs from workflow parallelism; the simulator treats both as a cap on this workload.",
  "production": "Pin images by digest, set service accounts and artifact repository policy, use TTL and pod GC carefully, and bound retry behavior. Monitor controller queue, pending pods and resource usage. Distinguish workflow failure from pod eviction and image-pull errors; preserve logs before cleanup.",
  "assessment": "Q: What is the difference between DAG dependencies and parallelism? A: Dependencies enforce order; parallelism limits concurrent eligible work. Exercise: increase branches and decrease semaphore limit; compare ideal and observed makespan.",
  "experiment": "Change parallel branches, workflow parallelism, semaphore capacity, benchmark duration and failure injection.",
  "references": [
    "https://argoproj.github.io/argo-workflows/walk-through/dag/",
    "https://argoproj.github.io/argo-workflows/synchronization/",
    "https://argo-workflows.readthedocs.io/en/latest/parallelism/"
  ],
  "choices": {},
  "language": "yaml"
};
