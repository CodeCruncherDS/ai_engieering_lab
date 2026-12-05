export default {
  "id": "serialization",
  "topic": "Packaging",
  "title": "Model serialization and artifact integrity",
  "curriculumConcept": "serialization",
  "scenario": "Safe model artifact restoration",
  "fundamentals": "Serialization converts learned model state or an executable representation into a durable artifact. Framework-specific formats can preserve model objects or state dictionaries; interchange formats target inference; MLflow flavors package framework metadata and loading conventions. Pickle-like formats may execute code during deserialization and should not be loaded from untrusted sources. Storing weights alone may omit preprocessing and architecture.",
  "architecture": "Persist model state, architecture/version metadata, preprocessing parameters and expected schema. Hash and sign artifacts in production, store them immutably and verify before loading. Recreate the model with compatible code and runtime, load state, then run prediction parity tests. An inference artifact need not contain optimizer state, whereas a training checkpoint often does.",
  "example": "A linear model stores ordered coefficients, bias, feature names and a schema version as JSON. The simulator serializes that state, optionally tampers with a weight after publication, checks a deterministic educational fingerprint, validates the expected schema version and restores the model before comparing predictions. No arbitrary code is executed.",
  "math": "Prediction is Σwᵢxᵢ + b. Artifact identity is a function of exact serialized bytes; a content fingerprint detects accidental differences in this demonstration. Production uses a cryptographic digest such as SHA-256 and signed/verified provenance. A digest alone does not establish trust if an attacker can replace both digest and artifact.",
  "code": "import json, hashlib\nartifact = json.dumps({\"schema_version\": 1, \"weights\": [2., -1.], \"bias\": .5},\n                      sort_keys=True, separators=(\",\", \":\")).encode()\ndigest = hashlib.sha256(artifact).hexdigest()\n# Store digest in an authenticated manifest. Verify before decoding.\nassert hashlib.sha256(artifact).hexdigest() == digest\nstate = json.loads(artifact)",
  "failure": "A corrupted artifact or incompatible schema must fail before predictions are returned. The second sequence tampers with serialized weights but retains the original fingerprint, triggering a load failure. On failure, keep the last approved artifact and investigate the provenance chain.",
  "production": "Use framework-supported safe formats where possible. Restrict deserialization to trusted artifacts; pin package versions, capture signatures, and test loading in a clean target environment. Preserve model architecture and preprocessing together. Separate identity, integrity and authorization: digest, signature, ACL and audit evidence have different roles.",
  "assessment": "Q: Does a valid digest imply a safe artifact? A: No; the expected digest must come from a trusted manifest, and the format may still execute code. Exercise: change expected schema version and observe rejection. Explain why training recovery needs more state than inference restoration.",
  "experiment": "Edit model weights, input vector, expected schema and tamper toggle. Observe serialization, integrity verification and parity.",
  "references": [
    "https://scikit-learn.org/stable/model_persistence",
    "https://mlflow.org/docs/latest/ml/model/"
  ],
  "choices": {},
  "language": "python"
};
