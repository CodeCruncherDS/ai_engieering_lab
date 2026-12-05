export default {
  "id": "traffic-routing",
  "topic": "Deployment",
  "title": "Weighted traffic routing",
  "curriculumConcept": "traffic routing",
  "scenario": "Version-sticky API traffic",
  "fundamentals": "Weighted assignment distributes requests across versions. A deterministic hash bucket can keep a stable cohort across retries if the version boundaries remain fixed.",
  "architecture": "A routing policy converts a stable request or user key to a bucket and maps bucket ranges to versions. This simulation uses seeded buckets for a fixed user ordering, not a production hash implementation.",
  "example": "In the illustrative version-sticky api traffic scenario, the baseline computation produces candidate: 9; champion: 31; observedWeight: 22.5. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "candidate fraction = candidate assigned / requests. Expected fraction approaches configured weight for a well-distributed hash.",
  "code": "bucket = int(hashlib.sha256(user_id.encode()).hexdigest()[:8], 16) % 100\nversion = \"candidate\" if bucket < weight else \"champion\"",
  "failure": "The alternate scenario changes weight. The calculated outcome becomes candidate: 23; champion: 17; observedWeight: 57.5. Raise candidate weight while retaining the seed. Verify that users already in the smaller candidate cohort stay there. Use explicit version tags and stable keys; validate sampled assignment, avoid hash-key bias and maintain session compatibility.",
  "production": "Use explicit version tags and stable keys; validate sampled assignment, avoid hash-key bias and maintain session compatibility.",
  "assessment": "Raise candidate weight while retaining the seed. Verify that users already in the smaller candidate cohort stay there. Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for weighted traffic routing; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://kserve.github.io/website/docs/reference/crd-api"
  ],
  "choices": {},
  "language": "python"
};
