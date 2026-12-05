import {run,defaults,visual} from './experiment/model.js';
import {sequences} from './learn/sequences.js';
const c={
  "id": "snapshots",
  "topic": "Data versioning",
  "title": "Snapshots",
  "sections": [
    {
      "title": "Fundamentals",
      "text": "Transactional table snapshots pin a consistent metadata and file set. Record table identifier and version alongside model runs. Isolation prevents reading half-written partitions."
    },
    {
      "title": "Real-world example: Demand forecasting",
      "text": "A forecast uses sales table version 42; new daily sales create version 43 without changing the pinned training read.",
      "animation": {
        "duration": 40,
        "nodes": [
          "Commit sales snapshot",
          "Pin table version 42",
          "Commit newer data",
          "Read pinned training snapshot"
        ],
        "steps": [
          "Commit sales snapshot",
          "Pin table version 42",
          "Commit newer data",
          "Read pinned training snapshot"
        ],
        "kind": "snapshots"
      }
    },
    {
      "title": "Mathematics and measurement",
      "text": "Snapshot age = current version time − pinned version time."
    },
    {
      "title": "Implementation example",
      "text": "SELECT * FROM sales VERSION AS OF 42;"
    },
    {
      "title": "Production failures and mitigation",
      "text": "Vacuum and retention may remove historical files; snapshots are not automatically permanent backups.",
      "animation": {
        "duration": 35,
        "nodes": [
          "Commit sales snapshot",
          "Pin table version 42",
          "Detect and isolate",
          "Recover safely"
        ],
        "steps": [
          "Commit sales snapshot",
          "Pin table version 42",
          "Vacuum and retention may remove historical files; snapshots are not automatically permanent backups.",
          "Verify output and resume only after validation"
        ],
        "kind": "snapshots"
      }
    },
    {
      "title": "Assessment",
      "text": "Explain the correctness invariant in this scenario. Identify how a late or invalid input affects the output, propose a monitoring metric, and describe a safe recovery procedure. Compare your proposed approach against the production considerations above."
    }
  ],
  "experiment": {
    "description": "Illustrative scenario: Changed records in 10000",
    "label": "Changed rows (%)"
  },
  "references": [
    "https://docs.delta.io/"
  ]
};
c.experiment.calculate=v=>"Changed records in 10000: "+String(v*100);
c.sections.splice(1,0,{"title": "Isolation, retention and rollback", "text": "Transactional tables publish metadata identifying a consistent set of files. Readers pin a snapshot while writers create new versions. Time travel requires both historical metadata and retained data files. Restoring an old version can create a new commit rather than erase history. Distinguish version pinning from disaster recovery: a table snapshot is not an independently protected backup. The example models logical keyed rows, not Delta\u2019s physical log, file compaction or concurrency protocol."});
let sequence=0;for(const section of c.sections){if(section.animation)section.animation={...section.animation,...sequences[sequence++]};}
c.experiment={...c.experiment,run,defaults,visual};
c.references=["https://docs.databricks.com/aws/en/tables/history"];
export default c;
