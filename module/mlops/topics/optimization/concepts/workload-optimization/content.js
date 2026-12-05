export default {
  "id": "workload-optimization",
  "topic": "Optimization",
  "title": "Resource choice under deadline and cost",
  "curriculumConcept": "workload optimization",
  "scenario": "Batch model training alternatives",
  "fundamentals": "Workload optimization selects an execution configuration satisfying quality, deadline and cost constraints. Faster devices can be cheaper if speedup exceeds price increase.",
  "architecture": "Benchmark each candidate with identical data and quality requirements, compute projected runtime and cost, discard infeasible candidates, and choose the cheapest remaining option.",
  "example": "For 360,000 samples, the CPU takes 7,200 seconds and misses the 3,600-second deadline. GPU options take 1,440 and 720 seconds. The optimized GPU costs 0.48 currency units and is the cheapest eligible candidate. A 600-second deadline makes all options infeasible. This is synthetic instructional data.",
  "math": "Runtime = samples / throughput; cost = runtime × hourly rate / 3600.",
  "code": "eligible = [x for x in benchmarks if x.seconds <= deadline and x.quality_ok]\nselected = min(eligible, key=lambda x: x.cost, default=None)",
  "failure": "The tighter deadline leaves no eligible option. Do not silently choose a cheaper but late workload.",
  "production": "Include startup, storage, network, accelerator memory limits and repeated training to target quality. These throughput values are synthetic.",
  "assessment": "When is a GPU with twice the hourly rate actually cheaper?",
  "experiment": "Change the parameters of resource choice under deadline and cost and compare the computed outcomes. No external infrastructure is contacted.",
  "references": [
    "https://docs.cloud.google.com/architecture/framework/sustainability/ai-ml-energy-efficiency/",
    "https://www.finops.org/framework/"
  ],
  "choices": {},
  "language": "python"
};
