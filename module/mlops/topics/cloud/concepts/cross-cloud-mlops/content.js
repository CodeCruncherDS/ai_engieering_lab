export default {
  "id": "cross-cloud-mlops",
  "topic": "Cloud",
  "title": "Cross-cloud architecture trade-offs",
  "curriculumConcept": "cross-cloud architecture comparison",
  "scenario": "Choose a platform for a portable training workload",
  "fundamentals": "Cloud platforms differ in identity, orchestration, artifact stores, registries, networking, quotas and managed serving. Portable model formats and containers reduce some migration work but do not eliminate data residency or IAM constraints.",
  "architecture": "Collect candidate platform inputs for the same workload, estimate compute/storage/egress, estimate transfer plus training time, reject candidates violating region, feature or budget constraints and compare eligible alternatives. Values are editable assumptions, not vendor pricing.",
  "example": "In the illustrative choose a platform for a portable training workload scenario, the baseline model computes selected: \"GCP\"; cost: 47; eligible: [\"GCP\", \"AWS\"]. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Cost=compute hours×rate + storage GB-month×rate + egress GB×rate. Transfer hours=GB×8000/(Mbps×3600), using decimal units; elapsed=transfer+training in a serial model.",
  "code": "eligible = [p for p in platforms if p.region_ok and p.features_ok and p.cost <= budget]\nselected = min(eligible, key=lambda p: p.cost) if eligible else None",
  "failure": "The alternate budget excludes the cheaper compliant candidate as well. The least expensive platform is not automatically eligible if data residency or required accelerator support fails.",
  "production": "Compare like-for-like benchmarks, service quotas, egress paths, compliance, operator skills and portability. Validate current regional rates from provider calculators; avoid storing real secrets in portable manifests.",
  "assessment": "Change the transfer volume and bandwidth. Explain when moving training to the data is preferable to moving data to training.",
  "experiment": "Edit the inputs for cross-cloud architecture trade-offs; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry.html",
    "https://cloud.google.com/vertex-ai/docs/pipelines/introduction",
    "https://learn.microsoft.com/en-us/azure/machine-learning/how-to-deploy-online-endpoints?view=azureml-api-2",
    "https://docs.databricks.com/gcp/en/machine-learning/manage-model-lifecycle/"
  ],
  "choices": {},
  "language": "python"
};
