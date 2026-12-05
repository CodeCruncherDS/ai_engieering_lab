export default {
  "id": "artifact-promotion",
  "topic": "CI/CD/CT",
  "title": "Immutable artifact promotion",
  "curriculumConcept": "artifact promotion",
  "scenario": "Development to production handoff",
  "fundamentals": "Promote the same content-addressed artifact through environments. A model version label is not a digest and mutable metadata does not establish binary identity.",
  "architecture": "A build produces one immutable artifact and digest. Each environment receives the same bytes via a controlled registry; verification occurs at the receiving boundary. This simulation compares digest labels, not actual hashes.",
  "example": "In the illustrative development to production handoff scenario, the baseline computation produces promoted: true; verified: 3. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "Every promoted digest must equal the originally attested digest; stop at first mismatch.",
  "code": "assert hashlib.sha256(blob).hexdigest() == approved_sha256\ncopy_exact_artifact(source, destination)",
  "failure": "The alternate scenario changes environmentDigests. The calculated outcome becomes promoted: false; verified: 1. Change the second environment digest. Identify where the chain stops and why later matching labels cannot repair the earlier mismatch. Use cryptographic hashes and signatures in production, immutable storage and authorization. This lab compares supplied digest identifiers, not binary bytes.",
  "production": "Use cryptographic hashes and signatures in production, immutable storage and authorization. This lab compares supplied digest identifiers, not binary bytes.",
  "assessment": "Change the second environment digest. Identify where the chain stops and why later matching labels cannot repair the earlier mismatch. Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for immutable artifact promotion; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning"
  ],
  "choices": {},
  "language": "python"
};
