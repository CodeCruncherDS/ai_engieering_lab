export default {
  "id": "dagster",
  "topic": "Orchestration",
  "title": "Dagster",
  "curriculumConcept": "Dagster",
  "scenario": "Partitioned feature assets",
  "fundamentals": "Dagster is an asset-oriented orchestrator: software-defined assets describe durable data or derived artifacts and their dependencies. Materialization records when an asset is produced. Partition definitions identify slices such as dates; partition mappings determine which upstream slices are required. Jobs execute selected assets, schedules and sensors trigger work, and IO managers handle persistence.",
  "architecture": "An asset graph connects raw events to daily features and a model dataset. A materialization record stores the dependency versions and code version used. Selecting a downstream asset does not magically repair an upstream partition; plan the required dependencies or report missing data. Asset checks and freshness conditions are distinct from task success.",
  "example": "Three dates have different raw versions and existing feature materializations. The lab compares each stored dependency fingerprint against the current desired version, flags stale or missing partitions, and materializes the selected dates. A missing raw partition blocks downstream work. This is an educational freshness planner, not Dagster’s full automation engine.",
  "math": "An asset partition is fresh if its recorded upstream version and code version match the desired versions. For same-partition dependencies, work set = selected partitions with missing or stale materializations and available upstream data. Different partition mappings (e.g. previous day) change this set.",
  "code": "from dagster import asset, DailyPartitionsDefinition, Definitions\npartitions = DailyPartitionsDefinition(start_date=\"2025-01-01\")\n@asset(partitions_def=partitions)\ndef raw_events(context):\n    return {\"partition\": context.partition_key}\n@asset(partitions_def=partitions)\ndef features(raw_events):\n    return raw_events\ndefs = Definitions(assets=[raw_events, features])",
  "failure": "A successful materialization may still be stale when an upstream partition is revised. Detect version mismatch and rematerialize downstream partitions with a controlled backfill. The alternate scenario requests a date with unavailable raw data; it must be blocked rather than declared fresh.",
  "production": "Use partition keys and versioned inputs, explicit partition mappings, asset checks, retry policies, appropriate IO managers and bounded backfill concurrency. Plan selective rematerialization instead of recomputing every date. Monitor missing dependencies and data freshness; preserve event logs and artifact retention for audit.",
  "assessment": "Q: How does asset-oriented orchestration differ from a task graph? A: Assets name durable outputs and their dependency relationships; tasks are execution units. Exercise: change the raw version for a date and select only that date. Explain why unrelated dates should not be recomputed.",
  "experiment": "Edit partition rows and selected dates. Observe stale detection, dependency blocking and rematerialization.",
  "references": [
    "https://dagster.io/docs/api/dagster/assets",
    "https://dagster.io/docs/api/dagster/execution",
    "https://docs.dagster.io/guides/build/partitions-and-backfills/partitioning-assets"
  ],
  "choices": {},
  "language": "python"
};
