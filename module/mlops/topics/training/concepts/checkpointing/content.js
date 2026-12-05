export default {
  "id": "checkpointing",
  "topic": "Training",
  "title": "Checkpointing and fault recovery",
  "curriculumConcept": "checkpointing",
  "scenario": "Spot GPU interruption",
  "fundamentals": "A checkpoint persists enough state to resume training rather than restart. Model weights alone are insufficient for exact continuation when optimizer momentum, learning-rate schedules, random states, data-loader position or gradient accumulation are involved. Distributed jobs require a consistent set of rank states and completed checkpoint metadata.",
  "architecture": "Save model and optimizer state to temporary durable storage, verify required shards, then atomically publish a manifest. Resume from the latest complete manifest. Reconstruct dataset version, random states and cursor. A failed write must not replace the last good checkpoint. Some distributed checkpoint formats support resharding across world sizes; compatibility must be tested.",
  "example": "A deterministic momentum optimizer trains a scalar model and periodically checkpoints. A worker crashes after a chosen step. Restore the saved weight, momentum and cursor and replay lost steps. Compare to uninterrupted execution; weights-only restore intentionally loses momentum and may change the result.",
  "math": "vₜ = μvₜ₋₁ + gₜ; wₜ = wₜ₋₁ − ηvₜ. Recovery replay steps = failed step − last committed checkpoint step. Expected lost work under uniform independent interruption within checkpoint interval I is approximately I/2, before checkpoint write overhead.",
  "code": "import torch\nstate = {\"model\": model.state_dict(), \"optimizer\": optimizer.state_dict(),\n         \"step\": step, \"rng\": torch.get_rng_state(), \"data_version\": data_version}\ntorch.save(state, \"checkpoint.tmp\")\n# Verify artifact and publish an atomic manifest in the target storage system.\n# On resume, load model, optimizer, cursor, RNG and scheduler state.",
  "failure": "A partial checkpoint or mismatched rank states can corrupt recovery. Keep the previous complete checkpoint and verify hashes. The alternate sequence restores weights but resets momentum to demonstrate divergence despite a valid model file.",
  "production": "Estimate checkpoint cost and interruption rate. Checkpoint more frequently for unreliable compute, but monitor storage throughput and memory staging. Persist data cursor and optimizer state for repeatable replay. Test recovery under controlled interruption; do not load untrusted pickled checkpoints.",
  "assessment": "Q: Why save optimizer state? A: Momentum and adaptive moments determine the next update. Exercise: crash just before a checkpoint and compare replay cost; disable optimizer restoration and measure divergence.",
  "experiment": "Change total steps, checkpoint interval, crash time and optimizer-state restoration.",
  "references": [
    "https://docs.pytorch.org/docs/stable/distributed.checkpoint.html",
    "https://docs.pytorch.org/tutorials/recipes/distributed_checkpoint_recipe.html"
  ],
  "choices": {},
  "language": "python"
};
