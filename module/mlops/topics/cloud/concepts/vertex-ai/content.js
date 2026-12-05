export default {
  "id": "vertex-ai",
  "topic": "Cloud",
  "title": "Google Cloud Vertex AI Pipelines",
  "curriculumConcept": "Vertex AI",
  "scenario": "Versioned training pipeline on GCP",
  "fundamentals": "Vertex AI Pipelines executes component DAGs defined in pipeline specifications, commonly using Kubeflow Pipelines. Artifacts and metadata track component outputs; caching can reuse equivalent prior executions. Pipeline service accounts require permissions to input/output resources. Google’s current documentation redirects the legacy Vertex AI Pipelines pages to Gemini Enterprise Agent Platform machine-learning Pipelines; the lab retains the established Vertex AI curriculum name.",
  "architecture": "Submit compiled pipeline spec with a dedicated service account and artifact root. This lab computes step reuse using simplified input artifact keys and a sequential execution path; changes to data invalidate dependent steps.",
  "example": "In the illustrative versioned training pipeline on gcp scenario, the baseline model computes minutes: 0; cacheHits: 3; completed: true. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "For each step, cache hit iff caching enabled and recorded execution key equals current input/code key. Modeled runtime=Σ duration of executed steps. Actual Vertex cache keys include component parameters and artifact identities.",
  "code": "from google.cloud import aiplatform\naiplatform.init(project=project, location=region)\njob = aiplatform.PipelineJob(display_name=\"train\", template_path=\"pipeline.json\", pipeline_root=artifact_root, enable_caching=True)\njob.run(service_account=pipeline_service_account)",
  "failure": "The alternate data version invalidates downstream cached artifacts. Reusing old output would violate the input lineage contract. A missing service account permission should prevent execution.",
  "production": "Pin component images, artifact roots and service account permissions. Declare all relevant inputs; avoid hidden external dependencies in cached components. Use managed metadata and evaluation gates.",
  "assessment": "Which cache entries must be invalidated when preprocessing code changes? How would you capture the training dataset artifact identity?",
  "experiment": "Edit the inputs for google cloud vertex ai pipelines; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/introduction",
    "https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/configure-caching"
  ],
  "choices": {},
  "language": "python"
};
