export default {
  "id": "serverless-inference",
  "topic": "Infrastructure",
  "title": "Serverless inference capacity",
  "curriculumConcept": "serverless",
  "scenario": "Burst-triggered model endpoint",
  "fundamentals": "Serverless scales execution environments on demand but cold starts, concurrency limits and timeouts still constrain response behavior. Provisioned concurrency trades cost for reduced initialization latency.",
  "architecture": "An arrival burst consumes warm environments first, starts cold environments up to the concurrency ceiling and rejects excess work in this single-burst abstraction.",
  "example": "In the illustrative burst-triggered model endpoint scenario, the baseline model computes accepted: 15; cold: 5; throttled: 0; maxMs: 900. Inspect the intermediate observations and compare the alternate scenario to understand the mechanism. These values are synthetic, not observed production measurements.",
  "math": "Accepted=min(burst,limit); warm=min(accepted,warm pool); cold=accepted−warm; cold latency=init+execution.",
  "code": "reserved = 20\n# Configure function timeout above measured p99 initialization + execution.\n# Publish a version before allocating provisioned concurrency.",
  "failure": "The alternate burst exceeds concurrency. More warm environments cannot bypass an account or reserved concurrency ceiling.",
  "production": "Measure cold and warm latency separately. Use queues for asynchronous work, cap retries, and budget provisioned capacity. Lambda concurrency details differ from managed ML serverless endpoints.",
  "assessment": "Calculate the number of throttled requests and maximum latency. When is a queue preferable to synchronous retries?",
  "experiment": "Edit the inputs for serverless inference capacity; compare baseline and alternate results, then inspect the intermediate evidence.",
  "references": [
    "https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html"
  ],
  "choices": {},
  "language": "python"
};
