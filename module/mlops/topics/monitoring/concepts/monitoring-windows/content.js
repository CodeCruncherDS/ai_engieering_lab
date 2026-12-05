export default {
  "id": "monitoring-windows",
  "topic": "Monitoring",
  "title": "Reference and sliding monitoring windows",
  "curriculumConcept": "monitoring windows",
  "scenario": "Seasonal request volume",
  "fundamentals": "Window boundaries determine the population being compared. Fixed training references detect departure from training; rolling references adapt but may conceal slow drift. Same-season comparisons reduce expected periodic variation.",
  "architecture": "Use event-time boundaries to select a current window, compare either the fixed starting reference or the immediately preceding nonoverlapping window, and retain the reference identity.",
  "example": "In the illustrative seasonal request volume scenario, the baseline computation produces referenceMean: 11.5; currentMean: 31.5; relativeChange: 1.7391; referenceStart: 0. Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "Use half-open intervals [start,end); relative change=(current mean−reference mean)/reference mean, undefined for zero baseline.",
  "code": "current = events[(events.ts >= start) & (events.ts < end)]\nreference = events[(events.ts >= ref_start) & (events.ts < ref_end)]",
  "failure": "The alternate scenario changes reference. The calculated outcome becomes referenceMean: 21.5; currentMean: 31.5; relativeChange: 0.4651; referenceStart: 4. Switch from fixed to previous-window reference. Explain how a rolling reference can mask gradual drift. Choose windows from event time, exclude future observations, account for missing periods and seasonality, record reference versions. Avoid selecting windows retrospectively to force alarms.",
  "production": "Choose windows from event time, exclude future observations, account for missing periods and seasonality, record reference versions. Avoid selecting windows retrospectively to force alarms.",
  "assessment": "Switch from fixed to previous-window reference. Explain how a rolling reference can mask gradual drift. Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for reference and sliding monitoring windows; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning"
  ],
  "choices": {
    "reference": [
      "fixed",
      "previous"
    ]
  },
  "language": "python"
};
