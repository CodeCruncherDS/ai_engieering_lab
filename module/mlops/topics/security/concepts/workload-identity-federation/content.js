export default {
  "id": "workload-identity-federation",
  "topic": "Security",
  "title": "Workload identity federation",
  "curriculumConcept": "workload identity federation",
  "scenario": "Keyless CI training identity",
  "fundamentals": "Federation exchanges an external workload identity for short-lived cloud credentials without storing a long-lived service account key. The issuer, audience, subject and mapped attributes must be trusted, and access to the target resource must still be authorized.",
  "architecture": "A workload presents an OIDC token to a configured trust provider; the provider validates issuer, audience, signature, expiration and attribute conditions, then exchanges the token. The target IAM policy independently controls actions.",
  "example": "In the illustrative keyless ci training identity scenario, the baseline model computes exchangeAllowed: true; credentialLifetime: 300. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Trust = verified signature ∧ expected issuer/audience ∧ allowed subject ∧ now < expiration. Effective credential lifetime is bounded by the modeled requested lifetime and remaining token lifetime.",
  "code": "# Example application credential discovery with a configured external-account file:\nimport google.auth\ncredentials, project = google.auth.default(scopes=[\"https://www.googleapis.com/auth/cloud-platform\"])",
  "failure": "The alternate audience is different from the trusted provider. Reject the token even if the issuer and subject appear valid.",
  "production": "Use exact repository and branch/subject conditions, a minimal target service account, short-lived tokens and auditing. The model does not decode JWTs, perform STS calls or assert provider-specific lifetime behavior.",
  "assessment": "Why does a valid token from the correct issuer still need audience and subject checks? Describe the distinction between federation and resource authorization.",
  "experiment": "Edit the inputs for workload identity federation; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://cloud.google.com/iam/docs/workload-identity-federation"
  ],
  "choices": {},
  "language": "python"
};
