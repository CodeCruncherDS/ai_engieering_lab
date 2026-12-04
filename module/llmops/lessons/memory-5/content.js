export default {
  "id": "memory-5",
  "title": "Memory",
  "concepts": [
    "KV cache",
    "eviction"
  ],
  "explanation": "KV cache stores attention keys and values from prior tokens. Its size grows with sequence length; eviction trades memory against recomputation or context loss.",
  "reference": "https://docs.vllm.ai/",
  "status": "section-level"
};
