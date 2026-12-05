export default {
  "id": "supply-chain",
  "topic": "Security",
  "title": "Software supply-chain verification",
  "curriculumConcept": "supply chain",
  "scenario": "Approve a signed inference image",
  "fundamentals": "Supply-chain security verifies where and how an artifact was built. A signature authenticates a signed claim only when the signer and trust policy are valid. Provenance must bind the artifact digest to the expected builder and source.",
  "architecture": "Read release evidence, verify the signature with a trusted identity, compare the signed subject digest and expected builder/source, scan the dependency inventory, and block on policy violations. This lab evaluates already supplied verification evidence.",
  "example": "In the illustrative approve a signed inference image scenario, the baseline model computes passed: true; failed: []. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Admission requires valid trusted signature ∧ subject digest match ∧ expected source/builder ∧ vulnerability threshold.",
  "code": "cosign verify --certificate-identity \"$EXPECTED_IDENTITY\" \\\n  --certificate-oidc-issuer \"$EXPECTED_ISSUER\" \"$IMAGE_DIGEST\"\n# Separately verify attestation and provenance against policy.",
  "failure": "The alternate provenance references an unexpected source revision. Even a valid signature must not authorize a different build.",
  "production": "Pin dependencies and image digests, isolate builders, retain SBOM/provenance, and use policy-bound verification. This model does not perform cryptographic signature verification or vulnerability scanning.",
  "assessment": "Explain the difference between an SBOM, a signature and provenance. What evidence prevents a signed but unauthorized image from being deployed?",
  "experiment": "Edit the inputs for software supply-chain verification; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://slsa.dev/spec/v1.1/verifying-artifacts"
  ],
  "choices": {},
  "language": "bash"
};
