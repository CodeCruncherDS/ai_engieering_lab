export default [
  {
    "name": "MLOps",
    "id": "mlops",
    "source": "https://ml-ops.org/",
    "topics": [
      {
        "title": "Data validation",
        "concepts": [
          "schema",
          "leakage",
          "missing values"
        ]
      },
      {
        "title": "Data engineering",
        "concepts": [
          "ETL",
          "ELT",
          "CDC",
          "streaming",
          "contracts"
        ]
      },
      {
        "title": "Data versioning",
        "concepts": [
          "DVC",
          "snapshots",
          "lineage"
        ]
      },
      {
        "title": "Feature engineering",
        "concepts": [
          "transformations",
          "selection"
        ]
      },
      {
        "title": "Feature stores",
        "concepts": [
          "Feast",
          "online/offline",
          "point-in-time joins"
        ]
      },
      {
        "title": "Experimentation",
        "concepts": [
          "reproducibility",
          "hyperparameters"
        ]
      },
      {
        "title": "Training",
        "concepts": [
          "scheduled",
          "incremental",
          "distributed"
        ]
      },
      {
        "title": "Orchestration",
        "concepts": [
          "Airflow",
          "Kubeflow",
          "Prefect",
          "Dagster",
          "Argo"
        ]
      },
      {
        "title": "Packaging",
        "concepts": [
          "ONNX",
          "wheels",
          "containers"
        ]
      },
      {
        "title": "Registry",
        "concepts": [
          "versions",
          "aliases",
          "promotion"
        ]
      },
      {
        "title": "Serving",
        "concepts": [
          "batch",
          "online",
          "async",
          "edge"
        ]
      },
      {
        "title": "Deployment",
        "concepts": [
          "canary",
          "shadow",
          "blue-green",
          "champion-challenger"
        ]
      },
      {
        "title": "CI/CD/CT",
        "concepts": [
          "integration",
          "delivery",
          "training"
        ]
      },
      {
        "title": "Monitoring",
        "concepts": [
          "data drift",
          "concept drift",
          "prediction drift"
        ]
      },
      {
        "title": "Observability",
        "concepts": [
          "logs",
          "metrics",
          "traces",
          "SLOs"
        ]
      },
      {
        "title": "Evaluation",
        "concepts": [
          "A/B testing",
          "offline and online"
        ]
      },
      {
        "title": "Infrastructure",
        "concepts": [
          "Terraform",
          "Docker",
          "Kubernetes",
          "serverless"
        ]
      },
      {
        "title": "Security",
        "concepts": [
          "IAM",
          "RBAC",
          "secrets",
          "supply chain"
        ]
      },
      {
        "title": "Governance",
        "concepts": [
          "model cards",
          "approvals",
          "audit"
        ]
      },
      {
        "title": "Cloud",
        "concepts": [
          "SageMaker",
          "Vertex AI",
          "Azure ML",
          "Databricks"
        ]
      },
      {
        "title": "Reliability",
        "concepts": [
          "retries",
          "idempotency",
          "disaster recovery"
        ]
      },
      {
        "title": "Optimization",
        "concepts": [
          "autoscaling",
          "FinOps"
        ]
      },
      {
        "title": "Emerging",
        "concepts": [
          "GitOps",
          "policy as code",
          "remediation"
        ]
      }
    ]
  },
  {
    "name": "LLMOps",
    "id": "llmops",
    "source": "https://docs.vllm.ai/",
    "topics": [
      {
        "title": "Foundations",
        "concepts": [
          "parameters",
          "context windows",
          "model families"
        ]
      },
      {
        "title": "Tokenization",
        "concepts": [
          "BPE",
          "WordPiece",
          "Unigram"
        ]
      },
      {
        "title": "Inference",
        "concepts": [
          "prefill",
          "decode",
          "autoregression"
        ]
      },
      {
        "title": "Sampling",
        "concepts": [
          "temperature",
          "top-k",
          "top-p",
          "min-p",
          "repetition penalties"
        ]
      },
      {
        "title": "Memory",
        "concepts": [
          "KV cache",
          "eviction"
        ]
      },
      {
        "title": "Batching",
        "concepts": [
          "static",
          "dynamic",
          "continuous"
        ]
      },
      {
        "title": "Attention optimization",
        "concepts": [
          "FlashAttention",
          "PagedAttention",
          "sliding windows"
        ]
      },
      {
        "title": "Inference optimization",
        "concepts": [
          "speculative decoding",
          "prefix caching",
          "chunked prefill"
        ]
      },
      {
        "title": "Quantization",
        "concepts": [
          "INT8",
          "INT4",
          "FP8",
          "FP4",
          "GPTQ",
          "AWQ",
          "GGUF"
        ]
      },
      {
        "title": "Serving",
        "concepts": [
          "vLLM",
          "SGLang",
          "TensorRT-LLM",
          "llama.cpp",
          "Ollama"
        ]
      },
      {
        "title": "Parallel inference",
        "concepts": [
          "tensor",
          "pipeline",
          "expert",
          "data"
        ]
      },
      {
        "title": "APIs",
        "concepts": [
          "SSE",
          "streaming",
          "structured output",
          "tool calling"
        ]
      },
      {
        "title": "Gateways",
        "concepts": [
          "routing",
          "fallback",
          "rate limits"
        ]
      },
      {
        "title": "Prompts",
        "concepts": [
          "few-shot",
          "versioning",
          "testing"
        ]
      },
      {
        "title": "Evaluation",
        "concepts": [
          "relevance",
          "safety",
          "groundedness",
          "judges"
        ]
      },
      {
        "title": "Observability",
        "concepts": [
          "traces",
          "spans",
          "tokens",
          "latency"
        ]
      },
      {
        "title": "Security",
        "concepts": [
          "injection",
          "leakage",
          "output validation"
        ]
      },
      {
        "title": "Cost",
        "concepts": [
          "caching",
          "routing",
          "token budgets"
        ]
      },
      {
        "title": "Deployment",
        "concepts": [
          "GPU clusters",
          "serverless",
          "edge"
        ]
      },
      {
        "title": "Emerging",
        "concepts": [
          "disaggregated prefill/decode",
          "KV sharing",
          "multimodal serving",
          "test-time compute"
        ]
      }
    ]
  },
  {
    "name": "RAG",
    "id": "rag",
    "source": "https://docs.llamaindex.ai/",
    "topics": [
      {
        "title": "Foundations",
        "concepts": [
          "grounding",
          "parametric knowledge"
        ]
      },
      {
        "title": "Ingestion",
        "concepts": [
          "PDF",
          "HTML",
          "OCR",
          "APIs",
          "tables"
        ]
      },
      {
        "title": "Processing",
        "concepts": [
          "metadata",
          "normalization",
          "deduplication"
        ]
      },
      {
        "title": "Chunking",
        "concepts": [
          "fixed",
          "recursive",
          "semantic",
          "hierarchical",
          "late"
        ]
      },
      {
        "title": "Embeddings",
        "concepts": [
          "dense",
          "sparse",
          "multimodal"
        ]
      },
      {
        "title": "Similarity",
        "concepts": [
          "cosine",
          "dot product",
          "Euclidean"
        ]
      },
      {
        "title": "Indexing",
        "concepts": [
          "flat",
          "HNSW",
          "IVF",
          "PQ"
        ]
      },
      {
        "title": "Retrieval",
        "concepts": [
          "BM25",
          "dense",
          "sparse",
          "hybrid"
        ]
      },
      {
        "title": "Query transformation",
        "concepts": [
          "rewriting",
          "expansion",
          "decomposition",
          "HyDE"
        ]
      },
      {
        "title": "Ranking",
        "concepts": [
          "cross-encoder",
          "bi-encoder",
          "RRF"
        ]
      },
      {
        "title": "Context",
        "concepts": [
          "compression",
          "ordering",
          "budgets"
        ]
      },
      {
        "title": "Advanced",
        "concepts": [
          "parent-child",
          "multi-hop"
        ]
      },
      {
        "title": "GraphRAG",
        "concepts": [
          "entities",
          "communities"
        ]
      },
      {
        "title": "Agentic RAG",
        "concepts": [
          "adaptive",
          "corrective",
          "tool retrieval"
        ]
      },
      {
        "title": "Multimodal",
        "concepts": [
          "images",
          "audio",
          "video"
        ]
      },
      {
        "title": "Generation",
        "concepts": [
          "citations",
          "abstention"
        ]
      },
      {
        "title": "Evaluation",
        "concepts": [
          "Recall@K",
          "Precision@K",
          "MRR",
          "nDCG",
          "faithfulness"
        ]
      },
      {
        "title": "Frameworks",
        "concepts": [
          "LangChain",
          "LlamaIndex",
          "Haystack",
          "DSPy"
        ]
      },
      {
        "title": "Production",
        "concepts": [
          "incremental indexing",
          "caching",
          "ACL"
        ]
      },
      {
        "title": "Security",
        "concepts": [
          "poisoning",
          "injection",
          "isolation"
        ]
      },
      {
        "title": "Emerging",
        "concepts": [
          "late interaction",
          "long-context hybrids"
        ]
      }
    ]
  },
  {
    "name": "Agentic AI",
    "id": "agents",
    "source": "https://langchain-ai.github.io/langgraph/",
    "topics": [
      {
        "title": "Foundations",
        "concepts": [
          "agents",
          "workflows",
          "autonomy"
        ]
      },
      {
        "title": "Architecture",
        "concepts": [
          "model",
          "tools",
          "instructions",
          "memory"
        ]
      },
      {
        "title": "Reasoning",
        "concepts": [
          "ReAct",
          "plan-execute",
          "reflection"
        ]
      },
      {
        "title": "Tool calling",
        "concepts": [
          "schemas",
          "validation",
          "execution"
        ]
      },
      {
        "title": "Memory",
        "concepts": [
          "episodic",
          "semantic",
          "procedural"
        ]
      },
      {
        "title": "State",
        "concepts": [
          "checkpoints",
          "persistence"
        ]
      },
      {
        "title": "Orchestration",
        "concepts": [
          "sequential",
          "parallel",
          "conditional",
          "cyclic"
        ]
      },
      {
        "title": "Multi-agent",
        "concepts": [
          "supervisor",
          "swarm",
          "handoffs"
        ]
      },
      {
        "title": "Communication",
        "concepts": [
          "message passing",
          "shared state"
        ]
      },
      {
        "title": "MCP",
        "concepts": [
          "hosts",
          "clients",
          "servers",
          "tools",
          "resources",
          "transports"
        ]
      },
      {
        "title": "A2A",
        "concepts": [
          "discovery",
          "delegation"
        ]
      },
      {
        "title": "Context engineering",
        "concepts": [
          "compaction",
          "isolation"
        ]
      },
      {
        "title": "Frameworks",
        "concepts": [
          "LangGraph",
          "AutoGen",
          "CrewAI",
          "Agents SDK",
          "ADK",
          "Pydantic AI"
        ]
      },
      {
        "title": "Human approval",
        "concepts": [
          "interrupts",
          "escalation"
        ]
      },
      {
        "title": "Reliability",
        "concepts": [
          "retries",
          "timeouts",
          "durable execution"
        ]
      },
      {
        "title": "Evaluation",
        "concepts": [
          "task success",
          "tool correctness"
        ]
      },
      {
        "title": "Observability",
        "concepts": [
          "traces",
          "cost"
        ]
      },
      {
        "title": "Security",
        "concepts": [
          "sandbox",
          "least privilege"
        ]
      },
      {
        "title": "Computer use",
        "concepts": [
          "browser",
          "desktop"
        ]
      },
      {
        "title": "Coding agents",
        "concepts": [
          "planning",
          "editing",
          "testing"
        ]
      },
      {
        "title": "Emerging",
        "concepts": [
          "long-running agents",
          "harnesses",
          "skills"
        ]
      }
    ]
  },
  {
    "name": "Kubernetes",
    "id": "kubernetes",
    "source": "https://kubernetes.io/docs/",
    "topics": [
      {
        "title": "Containers",
        "concepts": [
          "OCI",
          "Docker",
          "layers",
          "namespaces",
          "cgroups"
        ]
      },
      {
        "title": "Architecture",
        "concepts": [
          "API server",
          "etcd",
          "scheduler",
          "kubelet"
        ]
      },
      {
        "title": "Workloads",
        "concepts": [
          "Pods",
          "Deployments",
          "ReplicaSets",
          "StatefulSets",
          "DaemonSets"
        ]
      },
      {
        "title": "Batch",
        "concepts": [
          "Jobs",
          "CronJobs"
        ]
      },
      {
        "title": "Networking",
        "concepts": [
          "Services",
          "DNS",
          "CNI",
          "ingress",
          "Gateway API"
        ]
      },
      {
        "title": "Storage",
        "concepts": [
          "PV",
          "PVC",
          "CSI"
        ]
      },
      {
        "title": "Configuration",
        "concepts": [
          "ConfigMaps",
          "Secrets"
        ]
      },
      {
        "title": "Scheduling",
        "concepts": [
          "affinity",
          "taints",
          "tolerations"
        ]
      },
      {
        "title": "Resources",
        "concepts": [
          "requests",
          "limits",
          "quotas"
        ]
      },
      {
        "title": "Scaling",
        "concepts": [
          "HPA",
          "VPA",
          "KEDA",
          "Karpenter"
        ]
      },
      {
        "title": "Reliability",
        "concepts": [
          "probes",
          "disruption budgets"
        ]
      },
      {
        "title": "Security",
        "concepts": [
          "RBAC",
          "service accounts",
          "network policies"
        ]
      },
      {
        "title": "Deployment",
        "concepts": [
          "Helm",
          "Kustomize",
          "Argo CD",
          "Flux"
        ]
      },
      {
        "title": "Observability",
        "concepts": [
          "Prometheus",
          "Grafana",
          "OpenTelemetry"
        ]
      },
      {
        "title": "Mesh",
        "concepts": [
          "Istio",
          "Linkerd",
          "mTLS"
        ]
      },
      {
        "title": "Extensibility",
        "concepts": [
          "CRDs",
          "operators"
        ]
      },
      {
        "title": "GPU",
        "concepts": [
          "device plugins",
          "MIG",
          "GPU Operator"
        ]
      },
      {
        "title": "ML",
        "concepts": [
          "Kubeflow",
          "KServe",
          "Ray"
        ]
      },
      {
        "title": "Managed",
        "concepts": [
          "EKS",
          "GKE",
          "AKS"
        ]
      },
      {
        "title": "Troubleshooting",
        "concepts": [
          "OOMKilled",
          "CrashLoopBackOff",
          "pending pods"
        ]
      },
      {
        "title": "Emerging",
        "concepts": [
          "inference gateway",
          "GPU-aware scaling"
        ]
      }
    ]
  },
  {
    "name": "Fine-tuning",
    "id": "finetuning",
    "source": "https://huggingface.co/docs/peft/",
    "topics": [
      {
        "title": "Foundations",
        "concepts": [
          "pretraining",
          "transfer",
          "continued pretraining"
        ]
      },
      {
        "title": "Mathematics",
        "concepts": [
          "loss",
          "gradients",
          "backpropagation"
        ]
      },
      {
        "title": "Data",
        "concepts": [
          "instructions",
          "chat templates",
          "preference pairs"
        ]
      },
      {
        "title": "Quality",
        "concepts": [
          "deduplication",
          "contamination",
          "synthetic data"
        ]
      },
      {
        "title": "Full tuning",
        "concepts": [
          "freezing",
          "layer selection"
        ]
      },
      {
        "title": "SFT",
        "concepts": [
          "instruction tuning"
        ]
      },
      {
        "title": "PEFT",
        "concepts": [
          "adapters",
          "prefix tuning",
          "IA3"
        ]
      },
      {
        "title": "LoRA",
        "concepts": [
          "rank",
          "alpha",
          "dropout",
          "merging"
        ]
      },
      {
        "title": "QLoRA",
        "concepts": [
          "NF4",
          "double quantization"
        ]
      },
      {
        "title": "Advanced adapters",
        "concepts": [
          "DoRA",
          "AdaLoRA",
          "rsLoRA",
          "LoRA+"
        ]
      },
      {
        "title": "Preference",
        "concepts": [
          "DPO",
          "IPO",
          "ORPO",
          "KTO",
          "SimPO"
        ]
      },
      {
        "title": "RL",
        "concepts": [
          "RLHF",
          "RLAIF",
          "PPO",
          "GRPO"
        ]
      },
      {
        "title": "Reasoning",
        "concepts": [
          "RLVR",
          "rejection sampling"
        ]
      },
      {
        "title": "Distillation",
        "concepts": [
          "teacher-student",
          "logits"
        ]
      },
      {
        "title": "Optimization",
        "concepts": [
          "schedulers",
          "accumulation"
        ]
      },
      {
        "title": "Memory",
        "concepts": [
          "mixed precision",
          "checkpointing"
        ]
      },
      {
        "title": "Distributed",
        "concepts": [
          "FSDP",
          "DeepSpeed"
        ]
      },
      {
        "title": "Frameworks",
        "concepts": [
          "PEFT",
          "TRL",
          "Axolotl",
          "Unsloth",
          "LLaMA-Factory"
        ]
      },
      {
        "title": "Evaluation",
        "concepts": [
          "forgetting",
          "overfitting"
        ]
      },
      {
        "title": "Deployment",
        "concepts": [
          "adapter serving",
          "multi-LoRA"
        ]
      },
      {
        "title": "Emerging",
        "concepts": [
          "on-policy distillation",
          "multimodal alignment"
        ]
      }
    ]
  },
  {
    "name": "MLflow",
    "id": "mlflow",
    "source": "https://mlflow.org/docs/latest/",
    "topics": [
      {
        "title": "Architecture",
        "concepts": [
          "tracking server",
          "backend store",
          "artifact store"
        ]
      },
      {
        "title": "Experiments",
        "concepts": [
          "runs",
          "nested runs",
          "metrics",
          "tags"
        ]
      },
      {
        "title": "Tracking",
        "concepts": [
          "autologging",
          "system metrics"
        ]
      },
      {
        "title": "Artifacts",
        "concepts": [
          "files",
          "plots",
          "checkpoints",
          "datasets"
        ]
      },
      {
        "title": "Models",
        "concepts": [
          "flavors",
          "MLmodel",
          "signatures"
        ]
      },
      {
        "title": "PyFunc",
        "concepts": [
          "wrappers",
          "inference contracts"
        ]
      },
      {
        "title": "Dependencies",
        "concepts": [
          "environments",
          "code paths"
        ]
      },
      {
        "title": "Registry",
        "concepts": [
          "versions",
          "aliases",
          "tags"
        ]
      },
      {
        "title": "Lifecycle",
        "concepts": [
          "validation",
          "promotion",
          "rollback"
        ]
      },
      {
        "title": "Deployment",
        "concepts": [
          "REST",
          "containers",
          "batch"
        ]
      },
      {
        "title": "ML evaluation",
        "concepts": [
          "classification",
          "regression"
        ]
      },
      {
        "title": "GenAI tracing",
        "concepts": [
          "spans",
          "tool calls"
        ]
      },
      {
        "title": "GenAI evaluation",
        "concepts": [
          "scorers",
          "judges",
          "datasets"
        ]
      },
      {
        "title": "Prompt registry",
        "concepts": [
          "versions",
          "aliases"
        ]
      },
      {
        "title": "AI Gateway",
        "concepts": [
          "routing",
          "usage"
        ]
      },
      {
        "title": "Feedback",
        "concepts": [
          "annotation",
          "review"
        ]
      },
      {
        "title": "Monitoring",
        "concepts": [
          "quality regression"
        ]
      },
      {
        "title": "Integrations",
        "concepts": [
          "PyTorch",
          "sklearn",
          "LangChain"
        ]
      },
      {
        "title": "Databricks",
        "concepts": [
          "Unity Catalog",
          "Volumes",
          "permissions"
        ]
      },
      {
        "title": "Administration",
        "concepts": [
          "authentication",
          "migration",
          "backup"
        ]
      },
      {
        "title": "Emerging",
        "concepts": [
          "agent observability",
          "quality gates"
        ]
      }
    ]
  },
  {
    "name": "Transformers",
    "id": "transformers",
    "source": "https://huggingface.co/learn/llm-course/",
    "topics": [
      {
        "title": "Mathematics",
        "concepts": [
          "tensors",
          "probability",
          "calculus"
        ]
      },
      {
        "title": "Networks",
        "concepts": [
          "MLP",
          "activation"
        ]
      },
      {
        "title": "Language modeling",
        "concepts": [
          "n-grams",
          "RNN",
          "LSTM"
        ]
      },
      {
        "title": "Tokenization",
        "concepts": [
          "BPE",
          "Unigram",
          "WordPiece"
        ]
      },
      {
        "title": "Embeddings",
        "concepts": [
          "learned representations"
        ]
      },
      {
        "title": "Position",
        "concepts": [
          "sinusoidal",
          "RoPE",
          "ALiBi"
        ]
      },
      {
        "title": "Attention",
        "concepts": [
          "QKV",
          "scaled dot product"
        ]
      },
      {
        "title": "Variants",
        "concepts": [
          "MHA",
          "MQA",
          "GQA",
          "MLA"
        ]
      },
      {
        "title": "Masking",
        "concepts": [
          "causal",
          "padding",
          "sliding window"
        ]
      },
      {
        "title": "Blocks",
        "concepts": [
          "residual",
          "FFN",
          "normalization"
        ]
      },
      {
        "title": "Normalization",
        "concepts": [
          "LayerNorm",
          "RMSNorm"
        ]
      },
      {
        "title": "Activation",
        "concepts": [
          "ReLU",
          "GELU",
          "SwiGLU"
        ]
      },
      {
        "title": "Architecture",
        "concepts": [
          "encoder",
          "decoder",
          "encoder-decoder"
        ]
      },
      {
        "title": "MoE",
        "concepts": [
          "routing",
          "experts"
        ]
      },
      {
        "title": "Objectives",
        "concepts": [
          "causal",
          "masked",
          "contrastive"
        ]
      },
      {
        "title": "Generation",
        "concepts": [
          "logits",
          "softmax",
          "beam search"
        ]
      },
      {
        "title": "Long context",
        "concepts": [
          "sparse attention",
          "position scaling"
        ]
      },
      {
        "title": "Multimodal",
        "concepts": [
          "vision encoders",
          "projectors"
        ]
      },
      {
        "title": "Alternatives",
        "concepts": [
          "Mamba",
          "SSM"
        ]
      },
      {
        "title": "Interpretability",
        "concepts": [
          "activations",
          "probing"
        ]
      },
      {
        "title": "Emerging",
        "concepts": [
          "hybrid SSM",
          "linear attention",
          "latent attention"
        ]
      }
    ]
  },
  {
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
  },
  {
    "name": "Vector databases",
    "id": "vectors",
    "source": "https://qdrant.tech/documentation/",
    "topics": [
      {
        "title": "Foundations",
        "concepts": [
          "vectors",
          "normalization"
        ]
      },
      {
        "title": "Spaces",
        "concepts": [
          "clustering",
          "semantics"
        ]
      },
      {
        "title": "Metrics",
        "concepts": [
          "cosine",
          "Euclidean",
          "Manhattan",
          "dot product"
        ]
      },
      {
        "title": "Exact search",
        "concepts": [
          "brute force"
        ]
      },
      {
        "title": "ANN",
        "concepts": [
          "accuracy-performance"
        ]
      },
      {
        "title": "Graph",
        "concepts": [
          "HNSW",
          "construction parameters"
        ]
      },
      {
        "title": "Inverted",
        "concepts": [
          "IVF",
          "centroids"
        ]
      },
      {
        "title": "Compression",
        "concepts": [
          "product",
          "scalar",
          "binary quantization"
        ]
      },
      {
        "title": "Disk",
        "concepts": [
          "DiskANN",
          "SSD"
        ]
      },
      {
        "title": "Sparse",
        "concepts": [
          "inverted index"
        ]
      },
      {
        "title": "Hybrid",
        "concepts": [
          "dense",
          "sparse",
          "fusion"
        ]
      },
      {
        "title": "Filtering",
        "concepts": [
          "pre-filter",
          "post-filter",
          "payload indexes"
        ]
      },
      {
        "title": "Modeling",
        "concepts": [
          "collections",
          "namespaces",
          "schemas"
        ]
      },
      {
        "title": "CRUD",
        "concepts": [
          "upsert",
          "delete",
          "update"
        ]
      },
      {
        "title": "Distributed",
        "concepts": [
          "sharding",
          "replication",
          "consistency"
        ]
      },
      {
        "title": "Storage",
        "concepts": [
          "persistence",
          "snapshots"
        ]
      },
      {
        "title": "Performance",
        "concepts": [
          "recall",
          "QPS",
          "latency"
        ]
      },
      {
        "title": "Platforms",
        "concepts": [
          "Qdrant",
          "Milvus",
          "Weaviate",
          "Pinecone",
          "pgvector",
          "Chroma"
        ]
      },
      {
        "title": "Libraries",
        "concepts": [
          "FAISS",
          "hnswlib",
          "ScaNN"
        ]
      },
      {
        "title": "Operations",
        "concepts": [
          "backup",
          "migration",
          "reindex"
        ]
      },
      {
        "title": "Emerging",
        "concepts": [
          "multi-vector",
          "late interaction",
          "learned indexes"
        ]
      }
    ]
  }
]