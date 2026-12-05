export default {
  "id": "risk-assessment",
  "topic": "Governance",
  "title": "Model risk assessment and controls",
  "curriculumConcept": "risk assessment",
  "scenario": "Prioritize operational model hazards",
  "fundamentals": "Risk assessment identifies harms, likelihood, severity, affected stakeholders and control effectiveness. Ordinal risk scores are policy prioritization tools, not calibrated probabilities or expected monetary loss.",
  "architecture": "Inventory hazards, record inherent likelihood and impact, evaluate control effectiveness with evidence, compute a simplified residual priority score, and escalate risks above the declared tolerance.",
  "example": "In the illustrative prioritize operational model hazards scenario, the baseline model computes highestResidual: 6; escalate: []; eligible: true. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Inherent score=L×I; illustrative residual score=L×I×(1−control effectiveness). Multiplication of ordinal scales is a heuristic only.",
  "code": "risk = likelihood * impact\nresidual_priority = risk * (1 - validated_control_effectiveness)\nescalate = residual_priority > tolerance",
  "failure": "The alternate reduces the effectiveness of a safety control. Residual priority exceeds tolerance, requiring review, additional mitigation or a blocked release.",
  "production": "Use domain-specific severity definitions, documented control owners, independent validation, risk acceptance authority and recurring reassessment. High-severity hazards can warrant action irrespective of aggregate score.",
  "assessment": "Why is an ordinal score not a calibrated probability of harm? Propose a non-negotiable control for a high-impact failure.",
  "experiment": "Edit the inputs for model risk assessment and controls; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://www.nist.gov/itl/ai-risk-management-framework"
  ],
  "choices": {},
  "language": "python"
};
