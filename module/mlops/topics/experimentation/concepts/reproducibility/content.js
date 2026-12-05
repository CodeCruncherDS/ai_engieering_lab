export default {
  "id": "reproducibility",
  "topic": "Experimentation",
  "title": "Reproducibility",
  "curriculumConcept": "reproducibility",
  "scenario": "Retail demand forecast",
  "fundamentals": "An experiment is repeatable when the same declared inputs can reconstruct its result within a defined tolerance. Capture source commit, dataset snapshot, feature definitions, environment, initialization, seed, split strategy, hyperparameters and hardware/runtime. A random seed controls a pseudorandom stream; it does not guarantee identical results across devices, libraries, kernel choices or parallel reduction order. Distinguish bitwise reproducibility from statistical reproducibility.",
  "architecture": "Freeze the dataset before splitting, save split identifiers, and record the executable code and dependency lock. A tracking run binds those inputs to metrics and immutable artifacts. Replay in an isolated environment and compare model digests plus evaluation metrics. For nondeterministic GPU kernels use supported deterministic algorithms where practical; slower kernels or unsupported operations are explicit trade-offs.",
  "example": "A retailer estimates a one-parameter demand model using historical price-index observations. Replay the original SGD run and compare its slope and loss with a second run. Changing the shuffle seed or a single training label alters the optimizer trajectory; an identical small loss does not prove identical provenance.",
  "math": "For slope w, prediction is wx and L = mean((wx − y)²). Each SGD update is w ← w − 2ηx(wx − y). The demonstration uses a deterministic 32-bit PRNG, fixed update order and floating-point arithmetic, not a cryptographic digest. Compare |w₁ − w₂| to a declared tolerance; track both input fingerprint and metric drift.",
  "code": "import mlflow, torch\nimport random, numpy as np\nseed = 42\nrandom.seed(seed); np.random.seed(seed); torch.manual_seed(seed)\ntorch.use_deterministic_algorithms(True)\nwith mlflow.start_run():\n    mlflow.log_params({\"seed\": seed, \"data_version\": \"sales@42\", \"git_sha\": \"pinned-commit\"})\n    # Train using a pinned environment and persisted split.\n    # Log evaluation metrics and model artifact after training.",
  "failure": "If replay changes the input fingerprint, isolate differences in data, code or environment before diagnosing numerical variance. A lockfile alone cannot freeze hardware kernels; verify tolerance on the intended production runtime. The second explainer changes the seed and demonstrates why identical configuration names are insufficient.",
  "production": "Use immutable data snapshots, a lockfile, container digest and run IDs. Avoid mutable latest tags and hidden notebook state. Record preprocessing fit only on training data, deterministic data-loader seeding and hardware context. Test at least two seeds for robustness; report the distribution, not just the best run.",
  "assessment": "Q: Is setting torch.manual_seed sufficient? A: No; data ordering, other RNGs, kernels, hardware and dependencies also matter. Exercise: reproduce the same slope, then modify a training label and identify the first divergent epoch. What tolerance would your team document?",
  "experiment": "Change seeds, dataset, learning rate or tolerance. Compare deterministic replay trajectories.",
  "references": [
    "https://docs.pytorch.org/docs/main/generated/torch.use_deterministic_algorithms.html",
    "https://mlflow.org/docs/latest/ml/tracking"
  ],
  "choices": {},
  "language": "python"
};
