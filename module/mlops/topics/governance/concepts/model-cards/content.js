export default {
  "id": "model-cards",
  "topic": "Governance",
  "title": "Model cards and release evidence",
  "curriculumConcept": "model cards",
  "scenario": "Document a lending-risk model",
  "fundamentals": "A model card describes intended use, limitations, evaluation data, metric definitions, ethical considerations and operational ownership. It is evidence of documented review, not proof that a model is safe or compliant.",
  "architecture": "Attach a structured card to an immutable model version; verify required fields, match version and data identity, evaluate declared metrics and record gaps before release.",
  "example": "In the illustrative document a lending-risk model scenario, the baseline model computes completeness: 1; missing: []; versionMatch: true; eligible: true. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Completeness = present required fields / total required fields. Release also requires identity and quality constraints; completeness is not a substitute for evaluation.",
  "code": "card = {\"model_version\": version, \"intended_use\": intended_use,\n        \"limitations\": limitations, \"evaluation\": metrics, \"owner\": owner}\nwrite_json(card, \"model_card.json\")",
  "failure": "The alternate card omits limitations. A high metric score cannot compensate for missing mandatory documentation. Hold approval pending documented review.",
  "production": "Include training and evaluation dataset identifiers, slice support, failure modes, intended/excluded uses, owner and monitoring plan. Update documentation when behavior changes.",
  "assessment": "Design a card for a model that performs poorly on rare cases. Which evidence must be version-specific?",
  "experiment": "Edit the inputs for model cards and release evidence; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://huggingface.co/docs/hub/model-cards",
    "https://www.nist.gov/itl/ai-risk-management-framework"
  ],
  "choices": {},
  "language": "python"
};
