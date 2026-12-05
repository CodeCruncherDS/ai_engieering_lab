export default {
  "id": "encryption-key-policy",
  "topic": "Security",
  "title": "Encryption and key access",
  "curriculumConcept": "encryption",
  "scenario": "Encrypted training artifacts",
  "fundamentals": "Encryption at rest protects stored data when the key remains protected. Envelope encryption uses a data-encryption key for data and a key-encryption key to wrap it; encryption in transit protects network transfer. Key access is independently authorized.",
  "architecture": "Verify encryption state and transit requirements, check key status, and authorize a requesting workload against the key policy. No cryptographic operation is simulated; only policy and availability are modeled.",
  "example": "In the illustrative encrypted training artifacts scenario, the baseline model computes passed: true; failed: []. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Readable = valid encryption metadata ∧ key enabled ∧ authorized principal. Compliance can also require encrypted transit and a customer-managed key.",
  "code": "# Example KMS decryption of an encrypted data key; do not log plaintext.\nresponse = kms.decrypt(CiphertextBlob=wrapped_data_key, EncryptionContext={\"purpose\":\"training\"})\n# Use the data key with an authenticated encryption library.",
  "failure": "The alternate disables the key. Even an authorized principal cannot unwrap data encrypted with an unavailable key. Key retirement must account for retained backups.",
  "production": "Use managed KMS, scoped grants, context binding and TLS; test backup restore before retiring keys. Do not implement custom encryption algorithms.",
  "assessment": "Distinguish storage authorization from KMS authorization. Design rotation that preserves access to historical model versions.",
  "experiment": "Edit the inputs for encryption and key access; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html"
  ],
  "choices": {},
  "language": "python"
};
