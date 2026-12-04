export default {
  "id": "inference-optimization-8",
  "title": "Inference optimization",
  "concepts": [
    "speculative decoding",
    "prefix caching",
    "chunked prefill"
  ],
  "explanation": "Speculative decoding proposes tokens with a draft mechanism and verifies them with the target. Prefix caching reuses compatible KV blocks; chunked prefill interleaves work.",
  "reference": "https://docs.vllm.ai/",
  "status": "section-level"
};
