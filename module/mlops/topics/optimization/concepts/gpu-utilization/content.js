export default {
  "id": "gpu-utilization",
  "topic": "Optimization",
  "title": "GPU duty cycle and throughput",
  "curriculumConcept": "GPU utilization",
  "scenario": "Training input pipeline bottleneck",
  "fundamentals": "GPU utilization is the fraction of sampled time during which GPU activity is observed, not an exact measure of FLOP efficiency. Input stalls and checkpointing can reduce effective throughput.",
  "architecture": "Measure phase durations, utilization, throughput, accelerator count and price. Optimize the input pipeline and overlap host-to-device transfers before increasing GPUs.",
  "example": "The baseline spends 20 seconds reading, 50 training at 90% activity, 10 checkpointing, and 20 training at 80%. Weighted activity is (45+16)/100=61%. Reducing I/O phases to five seconds each cuts total runtime to 80 seconds without changing useful work. This is synthetic instructional data.",
  "math": "Time-weighted utilization = sum(duration × utilization) / total duration; cost = GPUs × hourly rate × seconds / 3600.",
  "code": "weighted = sum(dt*u for dt,u in observations) / sum(dt for dt,u in observations)\nthroughput = processed_samples / elapsed_seconds",
  "failure": "Shortening input and checkpoint phases raises modeled utilization and throughput. This assumes compute durations and sample count are unchanged.",
  "production": "Use profiler traces and DCGM metrics; distinguish memory utilization, SM activity, throughput and model FLOP utilization. Never assume high GPU utilization implies optimal efficiency.",
  "assessment": "Which profiler observations distinguish storage stalls from kernel inefficiency?",
  "experiment": "Change the parameters of gpu duty cycle and throughput and compare the computed outcomes. No external infrastructure is contacted.",
  "references": [
    "https://docs.cloud.google.com/architecture/framework/sustainability/ai-ml-energy-efficiency/",
    "https://docs.cloud.google.com/architecture/framework/perspectives/ai-ml/reliability"
  ],
  "choices": {},
  "language": "python"
};
