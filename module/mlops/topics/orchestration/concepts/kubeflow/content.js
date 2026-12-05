export default {
  "id": "kubeflow",
  "topic": "Orchestration",
  "title": "Kubeflow Pipelines",
  "curriculumConcept": "Kubeflow",
  "scenario": "Reusable training pipeline on Kubernetes",
  "fundamentals": "Kubeflow Pipelines (KFP) represents ML workflows as reusable components, typed parameters and artifacts. A Python DSL compiles pipeline definitions into an intermediate representation, then a compatible backend executes components, typically as container workloads. It is distinct from distributed training operators and model serving. Components communicate through declared inputs and outputs, not shared Python memory.",
  "architecture": "The orchestrator resolves dependencies and launches workloads with configured images, resources and identity. Artifacts are written to component-local paths and persisted via the backend. Metadata links artifacts to execution and pipeline runs. Caching can reuse earlier outputs when the relevant component execution identity and inputs match; disable caching for side effects or mutable external data.",
  "example": "A training pipeline preprocesses a dataset, trains a model, evaluates it and registers a candidate. Simulate two pipeline runs with versioned dataset and images; a cache key includes component inputs and image identity. Change learning rate, data version or image to see precisely which cached outputs become invalid. Registry publication is treated as a noncacheable side effect.",
  "math": "For this educational cache, keyᵥ = H(component version, image, declared parameters, upstream output IDs). With deterministic components and immutable inputs, equal keys permit reuse. Cached compute time saved = Σ duration of cache hits; this is not a complete model of KFP backend cache identity or actual wall-clock scheduling.",
  "code": "from kfp import dsl, compiler\n@dsl.component(base_image=\"python:3.11\")\ndef preprocess(data_version: str) -> str:\n    return data_version\n@dsl.component\ndef train(dataset: str, lr: float) -> str:\n    return f\"{dataset}:{lr}\"  # replace with real artifact training\n@dsl.pipeline(name=\"training\")\ndef pipeline(data_version: str = \"42\", lr: float = .01):\n    data = preprocess(data_version=data_version)\n    train(dataset=data.output, lr=lr)\ncompiler.Compiler().compile(pipeline, \"training.yaml\")",
  "failure": "If a component reads mutable external data without including its identity in inputs, a cache hit may silently return stale artifacts. Pass explicit dataset snapshot and immutable image digest; disable caching when necessary. The alternate animation changes the dataset version and demonstrates invalidation propagation.",
  "production": "Use component resource requests and limits, stable artifact types, service accounts, object storage permissions and ML metadata. Make output paths explicit; avoid shipping large Python objects as parameters. Inspect component logs, pod scheduling and cache status. Use separate pipeline definitions and immutable execution configuration; test compiled IR on the target backend version.",
  "assessment": "Q: Why should a mutable data source be represented as a versioned input? A: Cache identity must reflect content. Exercise: change only learning rate and compare reused preprocessing versus invalidated training and evaluation. Disable caching and compare saved work.",
  "experiment": "Change versioned inputs, training configuration and caching. Compare a baseline run against a second compiled-pipeline execution.",
  "references": [
    "https://www.kubeflow.org/docs/components/pipelines/overview/",
    "https://www.kubeflow.org/docs/components/pipelines/user-guides/core-functions/caching/",
    "https://www.kubeflow.org/docs/components/pipelines/user-guides/data-handling/artifacts/"
  ],
  "choices": {},
  "language": "python"
};
