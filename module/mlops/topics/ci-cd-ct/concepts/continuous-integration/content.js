export default {
  "id": "continuous-integration",
  "topic": "CI/CD/CT",
  "title": "Continuous integration for ML",
  "curriculumConcept": "integration",
  "scenario": "Parallel validation DAG",
  "fundamentals": "Continuous integration verifies source, preprocessing, tests and model contracts before artifact creation. ML tests include schema and deterministic small-fixture behavior as well as ordinary code tests.",
  "architecture": "Code and model-contract validation tasks form a DAG. Parallel workers run independent checks; artifact publication depends on all upstream checks. Failed prerequisites block downstream tasks.",
  "example": "In the illustrative parallel validation dag scenario, the baseline computation produces elapsed: 10; published: true; failed: []. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "A task starts when every predecessor succeeds and a worker is free; pipeline makespan is final completion time.",
  "code": "def test_model_contract():\n    assert predict(sample).shape == (len(sample),)",
  "failure": "The alternate scenario changes failedTask. The calculated outcome becomes elapsed: 6; published: false; failed: [\"schema\"]. Fail schema validation with zero retries. Trace which downstream tasks cannot start, then allow a retry and compare the makespan. Use isolated credentials and reproducible fixtures, fail closed on required checks and separate test execution from deployment.",
  "production": "Use isolated credentials and reproducible fixtures, fail closed on required checks and separate test execution from deployment.",
  "assessment": "Fail schema validation with zero retries. Trace which downstream tasks cannot start, then allow a retry and compare the makespan. Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for continuous integration for ml; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning"
  ],
  "choices": {
    "failedTask": [
      "",
      "lint",
      "schema",
      "unit",
      "model",
      "artifact"
    ]
  },
  "language": "python"
};
