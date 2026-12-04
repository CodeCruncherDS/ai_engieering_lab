export default {
  "name": "Distributed training",
  "id": "distributed",
  "source": "https://docs.pytorch.org/docs/stable/distributed.html",
  "topics": [
    {
      "title": "Hardware",
      "concepts": [
        "CPU",
        "GPU",
        "TPU",
        "NPU"
      ]
    },
    {
      "title": "GPU",
      "concepts": [
        "SM",
        "warps",
        "tensor cores"
      ]
    },
    {
      "title": "Memory",
      "concepts": [
        "registers",
        "shared memory",
        "HBM"
      ]
    },
    {
      "title": "Programming",
      "concepts": [
        "CUDA",
        "Triton",
        "kernels"
      ]
    },
    {
      "title": "Precision",
      "concepts": [
        "FP32",
        "TF32",
        "FP16",
        "BF16",
        "FP8",
        "FP4"
      ]
    },
    {
      "title": "Training memory",
      "concepts": [
        "weights",
        "gradients",
        "activations",
        "optimizer"
      ]
    },
    {
      "title": "Communication",
      "concepts": [
        "NCCL",
        "Gloo",
        "MPI"
      ]
    },
    {
      "title": "Collectives",
      "concepts": [
        "AllReduce",
        "AllGather",
        "ReduceScatter",
        "Broadcast",
        "AllToAll"
      ]
    },
    {
      "title": "Interconnects",
      "concepts": [
        "PCIe",
        "NVLink",
        "NVSwitch",
        "RDMA"
      ]
    },
    {
      "title": "Data parallel",
      "concepts": [
        "DP",
        "DDP"
      ]
    },
    {
      "title": "Tensor parallel",
      "concepts": [
        "row",
        "column sharding"
      ]
    },
    {
      "title": "Pipeline",
      "concepts": [
        "microbatches",
        "bubbles"
      ]
    },
    {
      "title": "Sharding",
      "concepts": [
        "FSDP",
        "FSDP2",
        "ZeRO"
      ]
    },
    {
      "title": "Sequence",
      "concepts": [
        "sequence and context parallel"
      ]
    },
    {
      "title": "Expert",
      "concepts": [
        "distributed MoE"
      ]
    },
    {
      "title": "Hybrid",
      "concepts": [
        "DP",
        "TP",
        "PP",
        "CP",
        "EP"
      ]
    },
    {
      "title": "Memory optimization",
      "concepts": [
        "checkpointing",
        "offload"
      ]
    },
    {
      "title": "Frameworks",
      "concepts": [
        "PyTorch",
        "DeepSpeed",
        "Megatron",
        "JAX"
      ]
    },
    {
      "title": "Clusters",
      "concepts": [
        "Slurm",
        "Kubernetes",
        "Ray"
      ]
    },
    {
      "title": "Checkpointing",
      "concepts": [
        "elastic recovery"
      ]
    },
    {
      "title": "Performance",
      "concepts": [
        "MFU",
        "profiling",
        "throughput"
      ]
    },
    {
      "title": "Emerging",
      "concepts": [
        "communication overlap",
        "low precision"
      ]
    }
  ]
};
