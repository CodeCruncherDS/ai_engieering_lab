export default {
  "id": "aws-sagemaker",
  "topic": "Cloud",
  "title": "AWS SageMaker AI lifecycle",
  "curriculumConcept": "SageMaker",
  "scenario": "Fraud model training and package approval",
  "fundamentals": "SageMaker AI Pipelines can orchestrate processing, training and evaluation steps; Model Registry tracks versioned model packages with approval status. Approval does not itself guarantee endpoint deployment.",
  "architecture": "Use versioned S3 inputs, pipeline execution role, processing and training, conditional evaluation gate, model package registration and separate authorized endpoint deployment. This simulation models pipeline dependency and release admission, not AWS resource provisioning.",
  "example": "In the illustrative fraud model training and package approval scenario, the baseline model computes minutes: 29; registered: true; deploymentEligible: true; approval: \"Approved\". Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Elapsed time follows dependency critical path in the bounded pipeline. Registration requires score ≥ threshold; deployment additionally requires Approved status and the serving role permission.",
  "code": "import boto3\nsm = boto3.client(\"sagemaker\")\npackage = sm.describe_model_package(ModelPackageName=package_arn)\nassert package[\"ModelApprovalStatus\"] == \"Approved\"\n# Deployment remains a separate authorized operation.",
  "failure": "The alternate candidate fails validation; no package is admitted by the modeled release gate. An approved previous package remains available for service continuity.",
  "production": "Pin image and model artifact identities, isolate execution and serving roles, retain evaluation artifacts and use endpoint health and traffic gates. Use CloudWatch and cost controls; verify actual service quotas separately.",
  "assessment": "Describe the difference between a pipeline execution, model package and deployed endpoint. What happens when a model is approved but the serving role is denied?",
  "experiment": "Edit the inputs for aws sagemaker ai lifecycle; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry.html",
    "https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-approve.html"
  ],
  "choices": {
    "approval": [
      "Approved",
      "PendingManualApproval",
      "Rejected"
    ]
  },
  "language": "python"
};
