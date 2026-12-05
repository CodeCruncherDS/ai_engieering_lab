export default {
  "id": "wheels",
  "topic": "Packaging",
  "title": "Python wheels and binary compatibility",
  "curriculumConcept": "wheels",
  "scenario": "Deploying a preprocessing library",
  "fundamentals": "A wheel is a built Python distribution, usually a ZIP archive with package files and distribution metadata. Its filename encodes distribution, version, optional build tag, Python tag, ABI tag and platform tag. Pure-Python wheels can often use py3-none-any; compiled extension wheels may require a specific interpreter ABI and platform. Source distributions differ because installation may build code locally.",
  "architecture": "Build in an isolated environment from pyproject.toml using a configured build backend. Inspect WHEEL, METADATA and RECORD; publish to a trusted package repository. An installer computes supported compatibility tags and selects a compatible distribution, then resolves dependencies. Installers consider Python requirements, platform markers, versions and manylinux/musllinux rules beyond this lab.",
  "example": "A team packages a preprocessing extension for Linux x86-64 and ARM64 along with a portable Python fallback. The simulator intersects each wheel’s expanded tag triples with the ordered target supported tags and ranks compatible candidates by tag preference within a single fixed package version. It demonstrates why an ARM host rejects an x86-only build.",
  "math": "A wheel with compressed tags p₁.p₂-a₁.a₂-t₁.t₂ expands to their Cartesian product. Compatibility holds if candidate tags ∩ environment-supported tags is nonempty. Tag priority is the minimum index of a matching supported tag. Version and dependency resolution occur separately.",
  "code": "python -m pip install build packaging\npython -m build --wheel\npython - <<'PYCODE'\nfrom packaging.tags import sys_tags\nfrom packaging.utils import parse_wheel_filename\nname, version, build, tags = parse_wheel_filename(\"preprocess-1.0-py3-none-any.whl\")\nprint(bool(set(sys_tags()) & tags))\nPYCODE",
  "failure": "A compiled wheel may fail to install or import if interpreter, ABI, architecture or required native libraries are incompatible. Use target-specific build jobs and test imports on each supported runtime. The alternate sequence selects an ARM64 target where the x86 wheel is rejected; the supported ARM or portable wheel is chosen.",
  "production": "Build reproducibly, pin build requirements, run tests against installed wheels rather than source checkout, and publish hashes and provenance. Prefer a compatible binary wheel for predictable installation; a source build may introduce toolchain variability. Maintain a platform matrix and test GPU/native extensions on the intended host.",
  "assessment": "Q: Is py3-none-any sufficient for code that requires a native library? A: The tag can be inappropriate if binary dependencies or platform assumptions restrict execution. Exercise: remove the portable wheel and switch architecture. Explain the difference between wheel compatibility and dependency resolution.",
  "experiment": "Edit wheel filenames and the target ordered supported-tag list. See expanded tags and matching preference.",
  "references": [
    "https://packaging.python.org/en/latest/specifications/platform-compatibility-tags/",
    "https://packaging.python.org/en/latest/specifications/binary-distribution-format/"
  ],
  "choices": {},
  "language": "bash"
};
