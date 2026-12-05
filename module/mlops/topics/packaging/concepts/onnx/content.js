export default {
  "id": "onnx",
  "topic": "Packaging",
  "title": "ONNX model graphs and runtime compatibility",
  "curriculumConcept": "ONNX",
  "scenario": "Portable fraud inference",
  "fundamentals": "ONNX is an interchange format for computational graphs, operators, tensor initializers and input/output definitions. Export converts the source framework model into graph operations; it does not serialize arbitrary Python control flow automatically. IR version and operator-set versions are separate compatibility dimensions. Runtime support, custom domains, dynamic shapes and execution providers determine whether an exported graph can run on a target platform.",
  "architecture": "A graph defines tensors and nodes with directed data dependencies. Export a trained model using supported operators, validate structure, optimize if appropriate and compare source versus target predictions. Bundle external tensor data where required. Inference runtime selects compatible kernels and execution providers. A graph format is not a container image or a guarantee of numerical equivalence.",
  "example": "A two-feature fraud model performs a matrix-vector product, adds a bias and applies ReLU. The lab evaluates each tensor operation and compares the final output with an independently calculated source expression. If the runtime lacks an operator or supports only a lower opset, it rejects the graph rather than fabricating output.",
  "math": "z = W x + b; ReLU(z) = max(0,z) elementwise. Numerical parity checks |y_export − y_source| ≤ atol + rtol·|y_source| for each output. Real models also require shape, dtype and representative-data validation. The simulator implements a tiny subset of mathematical ONNX operations; it is not an ONNX parser or execution provider.",
  "code": "import torch\nimport onnx\nimport onnxruntime as ort\n# model is an evaluated torch.nn.Module; example is a representative tensor.\ntorch.onnx.export(model, (example,), \"model.onnx\", input_names=[\"features\"],\n    output_names=[\"scores\"], opset_version=17)\nonnx.checker.check_model(\"model.onnx\")\nsession = ort.InferenceSession(\"model.onnx\", providers=[\"CPUExecutionProvider\"])\ny = session.run(None, {\"features\": example.detach().cpu().numpy()})",
  "failure": "An exporter may produce an operator the target runtime or accelerator cannot execute, or fall back to CPU with worse latency. The alternate animation removes Relu from supported operators and shows a blocked execution. Check graph and runtime versions, export with an appropriate opset, and test prediction parity and performance before release.",
  "production": "Choose ONNX when portable inference is valuable; preserve the training checkpoint separately if further fine-tuning is needed. Validate dynamic shapes, numerical tolerance, preprocessing and device support. Pin runtime, execution provider and model digest. Measure latency, memory and accuracy on representative traffic; test quantized artifacts independently.",
  "assessment": "Q: Does a successful ONNX export prove deployment readiness? A: No; runtime support and numerical/operational parity must be tested. Exercise: change the input vector, then disable an operator. Explain why version conversion may require re-export rather than just editing metadata.",
  "experiment": "Edit tensor values, graph opset and runtime capabilities. Inspect matrix product, bias, activation and parity.",
  "references": [
    "https://onnx.ai/onnx/intro/concepts.html",
    "https://onnx.ai/onnx/intro/",
    "https://scikit-learn.org/stable/model_persistence"
  ],
  "choices": {},
  "language": "python"
};
