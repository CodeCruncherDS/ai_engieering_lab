export default {
  "id": "edge-inference",
  "topic": "Serving",
  "title": "Edge inference",
  "curriculumConcept": "edge",
  "scenario": "Offline camera classifier",
  "fundamentals": "Edge inference operates under device memory, power and latency limits. Quantization reduces weight storage but accuracy and kernel support must be validated on hardware.",
  "architecture": "A signed model bundle is delivered to the device, verified, loaded into the local runtime and used offline. The release controller maintains a previous compatible bundle.",
  "example": "In the illustrative offline camera classifier scenario, the baseline computation produces fits: true; totalMB: 55. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "weight MB = parameters × bits / 8 / 1e6; total includes activation memory.",
  "code": "model = load_local_model()\nassert verify_signature(model_path)\noutput = model(frame)",
  "failure": "The alternate scenario changes bits. The calculated outcome becomes fits: false; totalMB: 130. Switch from 8-bit to 32-bit storage. Which memory terms does this estimate exclude, and how would you benchmark accuracy? Benchmark actual devices, keep a compatible fallback and verify signed model updates.",
  "production": "Benchmark actual devices, keep a compatible fallback and verify signed model updates.",
  "assessment": "Switch from 8-bit to 32-bit storage. Which memory terms does this estimate exclude, and how would you benchmark accuracy? Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for edge inference; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/docs/user_guide/batcher.html"
  ],
  "choices": {},
  "language": "python"
};
