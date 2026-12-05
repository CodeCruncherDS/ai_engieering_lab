export default {
  "id": "continuous-delivery",
  "topic": "CI/CD/CT",
  "title": "Continuous delivery for ML",
  "curriculumConcept": "delivery",
  "scenario": "Validated artifact release",
  "fundamentals": "Continuous delivery makes a validated immutable artifact deployable. Production deployment can require manual approval; continuous deployment removes the manual step, not quality checks.",
  "architecture": "An attested artifact moves from build output into a release store. A delivery gate verifies integrity, evidence, compatibility and approval before the artifact becomes eligible for deployment.",
  "example": "In the illustrative validated artifact release scenario, the baseline computation produces passed: true; failed: []. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "release eligibility = artifact verified AND tests passed AND target compatible AND approval when required.",
  "code": "assert verify_digest(artifact, expected_digest)\nassert tests_passed and environment_compatible\nrelease_candidate(artifact)",
  "failure": "The alternate scenario changes approved. The calculated outcome becomes passed: false; failed: [\"Approval\"]. Remove approval while keeping every technical check green. Distinguish release eligibility from activation and continuous deployment. Use environment-scoped permissions, auditable approvals and reversible releases; never rebuild the model independently per environment.",
  "production": "Use environment-scoped permissions, auditable approvals and reversible releases; never rebuild the model independently per environment.",
  "assessment": "Remove approval while keeping every technical check green. Distinguish release eligibility from activation and continuous deployment. Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for continuous delivery for ml; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning"
  ],
  "choices": {},
  "language": "python"
};
