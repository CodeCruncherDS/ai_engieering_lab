export default {
  "id": "azure-ml",
  "topic": "Cloud",
  "title": "Azure Machine Learning managed endpoints",
  "curriculumConcept": "Azure ML",
  "scenario": "Promote a versioned model and environment",
  "fundamentals": "Azure Machine Learning jobs can train models using versioned assets and environments. Managed online endpoints route requests to named deployments; traffic weights can be updated separately from deploying a candidate.",
  "architecture": "Resolve the model/environment versions, provision a candidate deployment, verify readiness and identity access, assign the requested traffic weight only if validation passes. This simulation estimates expected traffic/errors without calling Azure.",
  "example": "In the illustrative promote a versioned model and environment scenario, the baseline model computes eligible: true; candidateWeight: 0.1; expectedErrors: 110. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Candidate expected requests=N×w; expected errors=N×[(1−w)eStable+w eCandidate]. Deployment eligibility requires ready ∧ exact asset versions ∧ identity access.",
  "code": "from azure.ai.ml import MLClient\n# After creating and validating both named deployments:\nendpoint = ml_client.online_endpoints.get(name=endpoint_name)\nendpoint.traffic = {\"blue\": 90, \"green\": 10}\nml_client.online_endpoints.begin_create_or_update(endpoint).result()",
  "failure": "The alternate candidate environment does not match the approved version. Preserve stable traffic rather than routing to an incompatible runtime.",
  "production": "Use immutable model and environment versions, managed identity, private connectivity where needed, endpoint metrics and staged traffic updates. Treat authorization and readiness as separate gates.",
  "assessment": "Explain the difference between an endpoint and a deployment. How would you detect a candidate error regression hidden by low traffic weight?",
  "experiment": "Edit the inputs for azure machine learning managed endpoints; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://learn.microsoft.com/en-us/azure/machine-learning/how-to-deploy-online-endpoints?view=azureml-api-2"
  ],
  "choices": {},
  "language": "python"
};
