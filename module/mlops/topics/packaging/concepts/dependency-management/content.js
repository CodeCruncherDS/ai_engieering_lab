export default {
  "id": "dependency-management",
  "topic": "Packaging",
  "title": "Dependency locking and environment compatibility",
  "curriculumConcept": "dependency management",
  "scenario": "Resolving an inference environment",
  "fundamentals": "A reproducible model environment includes Python interpreter, direct and transitive package requirements, native libraries and platform constraints. A requirements specification describes an allowed set; a lock records a selected resolution, often with hashes and markers. A container also pins OS-level components. Dependency installation must use a trusted index and avoid mutable artifacts.",
  "architecture": "Resolve the dependency graph against available distributions and version constraints. Backtracking may select a lower version if a newer package conflicts with another requirement. Persist the chosen versions and artifact hashes, create a clean environment and test the model. MLflow records model dependencies, but inference requirements must be validated on target hardware and software.",
  "example": "A toy inference service depends on a model runtime and an evaluation package. Their requirements constrain a shared numerical library. The simulator implements bounded backtracking over a small package catalog with numeric versions and exact/range constraints. The alternate sequence introduces an impossible transitive conflict, causing resolution to fail rather than returning an inconsistent lock.",
  "math": "Find a mapping package → version such that every direct and transitive constraint is satisfied. The search checks all assigned versions against accumulated constraints; when no candidate satisfies a package, it backtracks. This lab uses integer versions and [min,max] inclusive intervals, not the full PEP 440 version and marker semantics.",
  "code": "python -m pip install pip-tools\npip-compile --generate-hashes requirements.in -o requirements.txt\npython -m pip install --require-hashes -r requirements.txt\npython -m pip check\n# Execute representative model inference in this clean, target-compatible environment.",
  "failure": "An incompatible transitive dependency may cause an installation error or a runtime import failure. Avoid overriding resolver conflicts blindly. The alternate sequence forces two disjoint requirements on the shared numerical library. Resolve by choosing compatible package versions or separating environments; document and test the fix.",
  "production": "Pin the interpreter and use a lock per target platform where necessary. Maintain vulnerability remediation through controlled lock updates and regression tests. Verify hashes, signatures and repository provenance; never embed credentials in dependency metadata. Include CUDA/driver compatibility and native libraries for GPU models.",
  "assessment": "Q: Why is pip freeze not a universal lock? A: It reflects one installed environment and may omit cross-platform compatibility or artifact integrity. Exercise: change the minimum numerical library requirement and inspect backtracking. Describe how to update a vulnerable dependency without breaking inference.",
  "experiment": "Edit the package catalog and root constraints. Observe search attempts, selected versions or conflict.",
  "references": [
    "https://packaging.python.org/en/latest/specifications/core-metadata/",
    "https://mlflow.org/docs/latest/ml/model/dependencies/"
  ],
  "choices": {},
  "language": "bash"
};
