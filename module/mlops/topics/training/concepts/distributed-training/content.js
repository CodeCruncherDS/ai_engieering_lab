export default {
  "id": "distributed-training",
  "topic": "Training",
  "title": "Distributed data-parallel training",
  "curriculumConcept": "distributed",
  "scenario": "Multi-worker demand regression",
  "fundamentals": "Data parallelism places model replicas on workers, each processing a different batch shard. Each worker computes a local gradient; collective communication combines gradients before a synchronized optimizer step. DDP typically averages gradients across processes. If local batch sizes differ, a naive mean of local means is not the global sample mean; correctly scale loss or aggregate sums and counts.",
  "architecture": "Distributed workers initialize a process group, synchronize model state, partition training examples, compute backward gradients and all-reduce buckets. A distributed sampler avoids overlapping shards; each epoch must update its shuffle seed. Tensor and pipeline parallelism partition model computation rather than only data and require different communication patterns.",
  "example": "A toy regression model is copied to multiple workers. The simulator distributes samples by index, calculates per-worker sums and mean gradients, compares weighted versus naive averaging, then updates all replicas. It also estimates ring all-reduce transfer volume and an idealized communication/compute step cost.",
  "math": "For local sample count nᵢ and mean gradient gᵢ, global gradient = Σnᵢgᵢ/Σnᵢ. Ring all-reduce transfers approximately 2(P−1)S/P bytes per rank for a gradient buffer of S bytes. Approximate step time = max local compute + bandwidth time + 2(P−1) message latency; overlap is omitted.",
  "code": "import torch\nfrom torch.nn.parallel import DistributedDataParallel as DDP\n# Launch via torchrun; initialize process group and set the local device.\nmodel = DDP(model.to(local_rank), device_ids=[local_rank])\nfor x, y in loader:  # equal local batches with a DistributedSampler\n    optimizer.zero_grad()\n    loss = criterion(model(x.to(local_rank)), y.to(local_rank))\n    loss.backward()\n    optimizer.step()",
  "failure": "A slow worker stalls synchronous collectives; rank failures require coordinated recovery. Uneven batch sizes can bias naive gradient averaging. The alternate animation intentionally selects naive averaging to expose the error against the exact full-batch gradient.",
  "production": "Measure throughput, scaling efficiency, GPU utilization, NCCL time and straggler variance. Use balanced shards, gradient accumulation and mixed precision when appropriate. Store coordinated checkpoints, cap retries and ensure matching collective order. Real GPU performance depends on topology and overlap, not just bandwidth.",
  "assessment": "Q: When is averaging worker means correct? A: When counts are equal (or explicit sample weighting is used). Exercise: choose three workers and seven samples; compare aggregation policies. Increase model buffer size and observe communication overhead.",
  "experiment": "Edit sample data, worker count, aggregation mode, bandwidth, gradient buffer and latency.",
  "references": [
    "https://docs.pytorch.org/docs/main/notes/ddp.html",
    "https://docs.pytorch.org/docs/main/generated/torch.nn.parallel.DistributedDataParallel.html"
  ],
  "choices": {
    "aggregation": [
      "weighted",
      "naive"
    ]
  },
  "language": "python"
};
