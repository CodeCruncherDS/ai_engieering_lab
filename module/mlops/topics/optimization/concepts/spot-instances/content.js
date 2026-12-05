export default {
  "id": "spot-instances",
  "topic": "Optimization",
  "title": "Interruptible compute and checkpoint economics",
  "curriculumConcept": "spot instances",
  "scenario": "Interrupted training job",
  "fundamentals": "Spot capacity trades lower price for interruption risk. Checkpointing bounds repeated training work but adds storage and compute overhead.",
  "architecture": "Persist model, optimizer, sampler and scheduler state durably. Resume from the latest consistent checkpoint after interruption; compare total cost and deadline against on-demand capacity.",
  "example": "A 100-minute training job saves every 20 work minutes. Simulated interrupts at elapsed minutes 35 and 75 cause 26 minutes of repeated work; four checkpoints and two restarts yield 144 elapsed minutes. At one unit/hour, modeled cost is 2.4 versus 5 for uninterrupted on-demand work. This is synthetic instructional data.",
  "math": "Cost = elapsed billed minutes × hourly rate / 60; repeated work = progress since last saved checkpoint at each simulated interruption.",
  "code": "if interruption_notice:\n    save_consistent_checkpoint(model, optimizer, sampler)\n    request_reschedule()",
  "failure": "Sparse checkpoints increase discarded work. The event model treats checkpointing as atomic, handles queued interruptions at the next step boundary and assumes restart time is billed.",
  "production": "Actual interruptions can occur during checkpoint writes; use atomic manifests, verify restoration and diversify instance pools. Compare completion probability and SLA, not price alone.",
  "assessment": "Derive the trade-off between frequent checkpoint overhead and lost work under interruption.",
  "experiment": "Change the parameters of interruptible compute and checkpoint economics and compare the computed outcomes. No external infrastructure is contacted.",
  "references": [
    "https://docs.aws.amazon.com/batch/latest/userguide/bestpractice6.html"
  ],
  "choices": {},
  "language": "python"
};
