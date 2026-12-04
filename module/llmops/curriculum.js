export default {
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
};
