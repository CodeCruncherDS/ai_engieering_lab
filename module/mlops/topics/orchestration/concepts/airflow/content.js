export default {
  "id": "airflow",
  "topic": "Orchestration",
  "title": "Apache Airflow",
  "curriculumConcept": "Airflow",
  "scenario": "Daily batch scoring pipeline",
  "fundamentals": "Airflow is a scheduler and orchestrator for finite workflows described as Python-defined directed acyclic graphs. A DAG describes dependencies; each DAG run corresponds to a logical interval or external trigger and each task instance has state. The scheduler coordinates scheduling decisions, the executor dispatches tasks, workers run operators, and the metadata database stores operational state. Airflow is not a streaming engine or model-training runtime.",
  "architecture": "A daily run waits for a data snapshot, extracts features, scores and publishes. Separate task attempts from DAG runs. Use a schedule and explicit data interval; catchup and backfill create historical runs subject to policy. XCom is suited to small metadata and artifact references, not large tensors. Pools, priority and active-run limits constrain work; retries re-run idempotent tasks.",
  "example": "A batch scoring DAG fans out validation and feature extraction after ingestion, joins them at scoring, then publishes. The simulator computes actual task eligibility, available slots, completion times and one configured first-attempt failure. Compare task retry with downstream blocking.",
  "math": "The earliest start of task v is at least max(end(u) for u in parents(v)). Without resource limits or failures, the makespan equals the weighted longest path; a worker limit and retry delays increase the schedule. The simplified model retries immediately once a slot is available, without Airflow-specific scheduler delays.",
  "code": "from airflow.sdk import dag, task\nfrom datetime import datetime, timezone\n@dag(schedule=\"@daily\", start_date=datetime(2025,1,1,tzinfo=timezone.utc), catchup=False)\ndef scoring():\n    @task(retries=2)\n    def prepare(): return \"s3://bucket/pinned/features.parquet\"\n    @task\n    def score(uri): return uri  # replace with inference job submission\n    score(prepare())\nscoring()",
  "failure": "A transient worker failure should retry an idempotent operation; repeated side effects must be prevented with a data-interval write key. The alternate scenario disables retry for the scoring failure, showing blocked publish. Historical backfill must not overwrite current results or select the current dataset inadvertently.",
  "production": "Use sensors or event-driven readiness rather than polling inside long-running Python tasks; use deferrable operators when supported. Persist large artifacts externally. Keep DAG parsing inexpensive, enforce pool quotas, monitor queue lag and task failures, and test DAG imports and task contracts. Store secrets in connections or a secrets backend; avoid embedding them in DAG code.",
  "assessment": "Q: What distinguishes a logical interval from actual start time? A: The interval identifies data; execution can be delayed. Exercise: set workers to one, then remove retries; explain the effect on completion time and downstream tasks.",
  "experiment": "Edit task durations, worker slots and retry settings. Inspect computed DAG states, attempt timeline and task log.",
  "references": [
    "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/",
    "https://airflow.apache.org/docs/apache-airflow/stable/concepts/dags.html",
    "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/backfill.html"
  ],
  "choices": {
    "failTask": [
      "",
      "Ingest",
      "Validate",
      "Features",
      "Score",
      "Publish"
    ]
  },
  "language": "python"
};
