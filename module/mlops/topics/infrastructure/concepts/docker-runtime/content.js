export default {
  "id": "docker-runtime",
  "topic": "Infrastructure",
  "title": "Docker resource isolation",
  "curriculumConcept": "Docker",
  "scenario": "Model container memory limits",
  "fundamentals": "A container shares the host kernel; cgroups constrain CPU and memory, while namespaces isolate resource views. Memory limits constrain actual usage and an OOM kill can occur when allocations exceed the limit.",
  "architecture": "Package the model into an immutable image, launch with explicit resource limits, monitor cgroup usage and terminate or restart unhealthy processes according to a supervised policy.",
  "example": "In the illustrative model container memory limits scenario, the baseline model computes totalMB: 1500; headroomMB: 100; maxConcurrency: 7; fits: true. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Total memory = runtime overhead + model bytes + concurrency × activation memory. Safe concurrency=floor((limit−base)/activation). This is a deterministic estimate, not a kernel OOM simulation.",
  "code": "docker run --memory=2g --cpus=2 --read-only \\\n  --tmpfs /tmp:rw,noexec,nosuid,size=64m model@sha256:<digest>",
  "failure": "The alternate request concurrency exceeds the memory budget. Reduce concurrency or provision more memory after profiling; a restart alone does not resolve systematic overload.",
  "production": "Use a non-root image, explicit resource constraints and read-only filesystem where practical. Account for allocator fragmentation, cache and process memory.",
  "assessment": "Find the highest safe concurrency; explain CPU limits versus CPU shares and why memory reservation is not a hard cap.",
  "experiment": "Edit the inputs for docker resource isolation; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://docs.docker.com/engine/containers/resource_constraints/"
  ],
  "choices": {},
  "language": "bash"
};
