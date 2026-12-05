export default {
  "id": "containers",
  "topic": "Packaging",
  "title": "Containers, image layers and build caching",
  "curriculumConcept": "containers",
  "scenario": "Reproducible inference image",
  "fundamentals": "Container images package a filesystem and runtime configuration as content-addressed layers and a manifest. A container adds an isolated process environment and writable layer; it shares the host kernel rather than being a full VM. Image tags can be moved, whereas digests identify immutable content. Reproducible inference requires pinned model, code, dependencies and base image identity.",
  "architecture": "A build starts from a base image and executes Dockerfile instructions. Cache identity depends on the instruction, parent state and relevant inputs. A changed early layer usually invalidates dependent later layers in a linear build. Multi-stage builds can copy only required artifacts into the runtime image. A registry stores layer blobs and manifests, while runtime processes pull and mount them.",
  "example": "An inference image contains base, dependencies, service code and model artifact layers. Build once, then change only the service code or dependency lock. The simulator calculates cache reuse and rebuild time in a linear pipeline and illustrates why stable instructions belong before frequently changing ones.",
  "math": "For this linear-build model, layer keyᵢ = H(parent key, instruction, input fingerprint). Rebuild time = Σ build time of cache misses. Approximate uncompressed image size = Σ layer sizes; actual transfer and storage vary with compression, shared layers and registry state.",
  "code": "FROM python:3.11-slim\nWORKDIR /srv\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY service/ ./service/\nCOPY model/ ./model/\nUSER 65532\nCMD [\"python\", \"-m\", \"service\"]\n# Pin the base to an approved digest and verify model artifact identity in production.",
  "failure": "A mutable base tag, unpinned dependency or hidden network input can invalidate reproducibility even if build caching appears correct. Never bake credentials into image layers; use build secrets and runtime identity. The alternate animation changes dependencies early in the chain and shows downstream invalidation.",
  "production": "Use minimal supported bases, non-root users, multi-stage builds, vulnerability scanning, signed provenance and a software bill of materials. Pin dependencies and native library versions. Distinguish CPU versus GPU runtime requirements; the GPU driver must be compatible with the container stack. Benchmark cold pulls and startup separately from inference latency.",
  "assessment": "Q: Why copy requirements before source code? A: Stable dependency installation can be reused when application files change. Exercise: reorder or edit layer inputs and compare rebuild cost. Explain why a tag is not sufficient for artifact identity.",
  "experiment": "Edit layer inputs, order, changed layer and cache enablement. Inspect which layers are reused and total estimated rebuild work.",
  "references": [
    "https://docs.docker.com/build/cache/",
    "https://docs.docker.com/build/cache/optimize",
    "https://docs.docker.com/learn/content/how-image-layers-and-the-build-cache-work/"
  ],
  "choices": {},
  "language": "dockerfile"
};
