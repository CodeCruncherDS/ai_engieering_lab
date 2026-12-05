export default {
  "id": "gpu-scheduling",
  "topic": "Infrastructure",
  "title": "GPU placement and accelerator capacity",
  "curriculumConcept": "GPU scheduling",
  "scenario": "Multi-GPU training queue",
  "fundamentals": "GPU scheduling requires a compatible device plugin, accelerator type and sufficient whole-device resources for a workload. Distributed gang scheduling may require all workers at once. This lab uses indivisible per-node GPU requests.",
  "architecture": "Inventory nodes by accelerator type, match job requirements and reserve whole devices on one eligible node; leave infeasible jobs pending without partial allocation.",
  "example": "In the illustrative multi-gpu training queue scenario, the baseline model computes admitted: 3; pending: []; freeGPUs: 3. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Remaining GPUs = allocated capacity − admitted GPU requests. Per-node fit matters; aggregate devices cannot satisfy a single-node request that is larger than every node.",
  "code": "resources:\n  limits:\n    nvidia.com/gpu: 2\nnodeSelector:\n  accelerator: a100",
  "failure": "The alternate job requests four A100 GPUs on nodes that cannot satisfy it. Adding a different GPU type does not satisfy the compatibility constraint.",
  "production": "Validate device plugins, driver/CUDA compatibility, topology and interconnect. MIG, time-slicing and gang scheduling require explicit policies; not modeled here.",
  "assessment": "Construct a scenario where total free GPUs exceed a request but no node can satisfy it. How would gang scheduling change admission?",
  "experiment": "Edit the inputs for gpu placement and accelerator capacity; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://kubernetes.io/docs/tasks/manage-gpus/scheduling-gpus/"
  ],
  "choices": {},
  "language": "yaml"
};
