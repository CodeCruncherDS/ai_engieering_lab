export default {
  "id": "secret-rotation",
  "topic": "Security",
  "title": "Secret lifecycle and rotation",
  "curriculumConcept": "secrets",
  "scenario": "Feature-store credential rollover",
  "fundamentals": "Secrets must be injected at runtime, restricted to authorized workloads, rotated and revoked. Secret rotation requires coordinating producer and consumer versions; deleting an old credential before consumers refresh creates an outage.",
  "architecture": "Publish the new credential, measure propagation to consumers, verify connections, then revoke the previous credential only after every required consumer acknowledges the new version. This lab stores version numbers, never secret material.",
  "example": "In the illustrative feature-store credential rollover scenario, the baseline model computes stale: 1; failedRequests: 0; safeToRevoke: false; revoked: false. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Stale consumers = count(version ≠ newVersion); failed requests after revocation = sum(requests of stale consumers).",
  "code": "# Fetch a short-lived secret using workload identity.\ncredential = secret_provider.get_latest(\"feature-store\")\nclient = connect(credential)\n# Never log credential values.",
  "failure": "The alternate revokes the old credential while a worker is still using it, causing rejected requests. Restore overlap or reload the worker, then revoke deliberately.",
  "production": "Use a managed secret store and short lifetimes; ensure version-aware reload, no secret values in logs, least privilege, audit and tested revocation. Kubernetes Secret values are not protected merely by base64 encoding.",
  "assessment": "Design a rotation invariant for multiple replicas. Compare rolling reload with hot credential refresh.",
  "experiment": "Edit the inputs for secret lifecycle and rotation; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://kubernetes.io/docs/concepts/configuration/secret/"
  ],
  "choices": {},
  "language": "python"
};
