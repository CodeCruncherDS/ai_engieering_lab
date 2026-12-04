import {run,defaults,visual} from './experiment/model.js';
import {sequences} from './learn/sequences.js';
const c={
  "id": "contracts",
  "topic": "Data engineering",
  "title": "Data contracts",
  "sections": [
    {
      "title": "Fundamentals",
      "text": "Contracts specify structural schema, semantics, ownership, freshness, compatibility and service expectations. Enforce them in producer CI and consumer runtime."
    },
    {
      "title": "Real-world example: Catalog integration",
      "text": "A product price changes from rupees to paise. The numerical type remains identical but the meaning changes, so a semantic version or explicit unit is required.",
      "animation": {
        "duration": 40,
        "nodes": [
          "Propose catalog change",
          "Validate structural and semantic contract",
          "Reject incompatible revision",
          "Publish versioned feed"
        ],
        "steps": [
          "Propose catalog change",
          "Validate structural and semantic contract",
          "Reject incompatible revision",
          "Publish versioned feed"
        ],
        "kind": "contracts"
      }
    },
    {
      "title": "Mathematics and measurement",
      "text": "Freshness lag = current time − last successful publication time."
    },
    {
      "title": "Implementation example",
      "text": "def compatible(old, new):\n    return all(new.get(k) == t for k,t in old.items())"
    },
    {
      "title": "Production failures and mitigation",
      "text": "Coordinate breaking changes through versioned interfaces and dual publication.",
      "animation": {
        "duration": 35,
        "nodes": [
          "Propose catalog change",
          "Validate structural and semantic contract",
          "Detect and isolate",
          "Recover safely"
        ],
        "steps": [
          "Propose catalog change",
          "Validate structural and semantic contract",
          "Coordinate breaking changes through versioned interfaces and dual publication.",
          "Verify output and resume only after validation"
        ],
        "kind": "contracts"
      }
    },
    {
      "title": "Assessment",
      "text": "Explain the correctness invariant in this scenario. Identify how a late or invalid input affects the output, propose a monitoring metric, and describe a safe recovery procedure. Compare your proposed approach against the production considerations above."
    }
  ],
  "experiment": {
    "description": "Illustrative scenario: Freshness violation (1 = yes)",
    "label": "Minutes since last publication"
  },
  "references": [
    "https://open-data-contract-standard.github.io/"
  ]
};
c.experiment.calculate=v=>"Freshness violation (1 = yes): "+String(v>30?1:0);
c.sections.splice(1,0,{"title": "Compatibility directions", "text": "Backward compatibility means new readers can handle old data under the chosen encoding; forward compatibility concerns old readers of new data. Adding nullable fields is only safe if reader behavior supports it. Semantic units, timezone, privacy and freshness are contract obligations even when column types match. The lab implements a conservative consumer rule, not a universal Avro or Protobuf compatibility checker. Use schema registry policies and consumer contract tests for the actual encoding."});
let sequence=0;for(const section of c.sections){if(section.animation)section.animation={...section.animation,...sequences[sequence++]};}
c.experiment={...c.experiment,run,defaults,visual};
c.references=["https://bitol-io.github.io/open-data-contract-standard/latest/home/"];
export default c;
