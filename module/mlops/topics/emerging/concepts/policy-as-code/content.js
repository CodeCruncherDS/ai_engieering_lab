export default {
  "id": "policy-as-code",
  "topic": "Emerging",
  "title": "Policy-as-code admission",
  "curriculumConcept": "policy as code",
  "scenario": "Model release admission policy",
  "fundamentals": "Policy as code evaluates declarative, versioned rules against supplied facts. Admission control should default to deny when required evidence is absent.",
  "architecture": "Gather verified artifact identity, security scan, model evaluation and approval evidence; evaluate independent rules; return a decision and failed rule identifiers.",
  "example": "A signed, approved model with a private endpoint, no critical vulnerabilities and accuracy 0.92 meets the 0.90 floor. Change the vulnerability count to one: admission fails, despite the same predictive performance. This is synthetic instructional data.",
  "math": "Admission = conjunction of all mandatory predicates. Missing evidence is not equivalent to a passing control.",
  "code": "package model.release\n\nimport rego.v1\ndefault allow := false\nallow if {\n    input.signed == true\n    input.approved == true\n    input.public_endpoint == false\n    input.critical_vulnerabilities == 0\n    input.accuracy >= input.min_accuracy\n}",
  "failure": "One critical finding blocks admission even if accuracy improves. The model evaluates provided facts rather than performing security scans or validating signatures.",
  "production": "Test policies with positive and negative fixtures, version rule bundles, maintain exception expiry, and enforce on trusted data from independent systems.",
  "assessment": "Explain the difference between an advisory policy check and an admission controller.",
  "experiment": "Change the parameters of policy-as-code admission and compare the computed outcomes. No external infrastructure is contacted.",
  "references": [
    "https://www.openpolicyagent.org/docs/"
  ],
  "choices": {},
  "language": "rego"
};
