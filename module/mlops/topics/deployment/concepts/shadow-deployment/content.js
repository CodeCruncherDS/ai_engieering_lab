export default {
  "id": "shadow-deployment",
  "topic": "Deployment",
  "title": "Shadow deployment",
  "curriculumConcept": "shadow",
  "scenario": "Credit decision parity",
  "fundamentals": "Mirror live requests to a candidate without using its predictions in the response. Compare paired outputs with correlation IDs. Shadow calls consume resources and must not execute side effects.",
  "architecture": "Return the champion response to the caller; asynchronously mirror a permitted subset to the candidate. Pair candidate and champion predictions by request ID in an isolated comparison store.",
  "example": "In the illustrative credit decision parity scenario, the baseline computation produces mirrored: 5; mae: 0.024; disagreement: 0; servedBy: \"champion\". Follow the visual states to reconstruct the calculation. These are model outputs for synthetic inputs, not measured production benchmarks.",
  "math": "MAE = mean(|candidate−champion|); disagreement = count of different thresholded classes / paired observations.",
  "code": "champion = stable.predict(x)\nshadow_queue.submit(request_id, x)\nreturn champion",
  "failure": "The alternate scenario changes candidate. The calculated outcome becomes mirrored: 5; mae: 0.28; disagreement: 0.6; servedBy: \"champion\". Increase disagreement. Explain why the caller remains unaffected and why shadow comparison cannot replace labelled evaluation. Separate shadow resource budgets; redact sensitive inputs and suppress writes. Shadow agreement is not proof of predictive quality.",
  "production": "Separate shadow resource budgets; redact sensitive inputs and suppress writes. Shadow agreement is not proof of predictive quality.",
  "assessment": "Increase disagreement. Explain why the caller remains unaffected and why shadow comparison cannot replace labelled evaluation. Then specify an invariant, a monitoring signal, an operational guardrail and a test case for your proposed production implementation.",
  "experiment": "Edit the inputs for shadow deployment; execute the model, compare states and inspect the computed metrics.",
  "references": [
    "https://kserve.github.io/website/docs/reference/crd-api"
  ],
  "choices": {},
  "language": "python"
};
