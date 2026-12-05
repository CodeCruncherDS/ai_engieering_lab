export default {
  "id": "artifact-integrity",
  "topic": "Security",
  "title": "Artifact integrity and digest verification",
  "curriculumConcept": "artifact integrity",
  "scenario": "Model download verification",
  "fundamentals": "A cryptographic digest binds an artifact to exact bytes; integrity is distinct from authenticity. A trusted manifest must identify the digest expected from the release. This experiment compares supplied digest strings; use a real SHA-256 implementation to compute them in production.",
  "architecture": "Load an independently authenticated manifest, compare each computed artifact digest to its expected digest, detect missing or unexpected entries, then permit loading only if the artifact set is complete and exact.",
  "example": "In the illustrative model download verification scenario, the baseline model computes verified: 2; failed: []; passed: true. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Integrity pass iff expected IDs = observed IDs and each SHA-256 digest matches. This lab compares precomputed values, not cryptographic signatures.",
  "code": "import hashlib\nfrom pathlib import Path\nactual = hashlib.sha256(Path(\"model.bin\").read_bytes()).hexdigest()\nif actual != trusted_manifest[\"model.bin\"]:\n    raise ValueError(\"Artifact digest mismatch\")",
  "failure": "The alternate model digest differs from the trusted manifest. Quarantine the artifact and retrieve it from an authorized immutable source.",
  "production": "Authenticate manifests, avoid unsafe model deserialization, verify at both publication and consumption, and retain immutable versions. Hash matches do not prove model quality.",
  "assessment": "Demonstrate detection of a missing artifact and an extra artifact. Why does an attacker-controlled manifest defeat integrity-only checks?",
  "experiment": "Edit the inputs for artifact integrity and digest verification; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://slsa.dev/spec/v1.1/verifying-artifacts"
  ],
  "choices": {},
  "language": "python"
};
