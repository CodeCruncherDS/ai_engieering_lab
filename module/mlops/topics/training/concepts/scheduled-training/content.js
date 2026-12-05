export default {
  "id": "scheduled-training",
  "topic": "Training",
  "title": "Scheduled training",
  "curriculumConcept": "scheduled",
  "scenario": "Daily inventory forecast",
  "fundamentals": "Scheduled training creates candidate artifacts at known data intervals rather than training on every request. A calendar trigger is separate from data readiness, validation and compute availability. Distinguish logical data interval from actual start time; a delayed run must read the intended immutable partition, not whatever is latest when it starts.",
  "architecture": "A scheduler emits a run key (pipeline, data interval, configuration digest). A readiness gate checks the expected dataset publication time and freshness. A queue admits at most the configured concurrent jobs; training writes a candidate artifact and evaluation independently decides promotion. Idempotent run keys protect repeated trigger delivery.",
  "example": "Every 24 hours an inventory model trains on the prior day. The input table can arrive late. The simulator computes interval triggers, waits for readiness, skips jobs exceeding the delay SLA, and schedules admitted jobs using bounded worker slots.",
  "math": "Eligible start = max(trigger time, data ready time, worker available time). Trigger lag = actual start − trigger. For C workers with duration D and interval I, sustained capacity is roughly C/D; queue growth occurs when arrivals 1/I exceed service capacity.",
  "code": "from datetime import datetime, timezone\n\ndef training_key(pipeline, interval_start, data_version):\n    return f\"{pipeline}:{interval_start.isoformat()}:{data_version}\"\n# Persist this key with a uniqueness constraint before submission.\n# Resolve the interval snapshot, then submit training; evaluate separately.",
  "failure": "Late data can cause duplicate or stale artifacts if the job reads latest data. On missed freshness SLA, record skipped status and reconcile the interval via an explicit backfill. The alternate scenario increases publication delay to show skipped triggers.",
  "production": "Set data readiness, retry policy, max active runs, compute quotas and alert thresholds. Use UTC internally and test DST for local calendars. Separate retraining triggers from auto-promotion. For regulated models document who can backfill and when previously published artifacts may be replaced.",
  "assessment": "Q: Does a daily schedule guarantee daily models? A: No; data readiness, runtime and failures affect completion. Exercise: increase duration until jobs queue, then increase worker count. Compare freshness SLA with queue delay.",
  "experiment": "Change trigger interval, data delays, duration and concurrency. Inspect computed schedule and blocked runs.",
  "references": [
    "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/",
    "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/backfill.html"
  ],
  "choices": {},
  "language": "python"
};
