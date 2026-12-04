const c={
  "id": "schema",
  "topic": "Data validation",
  "title": "Schema validation",
  "sections": [
    {
      "title": "Fundamentals",
      "text": "A schema contract distinguishes structural validity from statistical quality. Validate required columns, types, nullability, ranges, uniqueness and enumerations before committing a training partition. A nullable additive field is usually backward compatible; removing a required field or changing its meaning is not."
    },
    {
      "title": "Real-world example: Bank payment ingestion",
      "text": "A payment amount must be nonnegative, currency must belong to the supported ISO currency set, and transaction_id must be unique. The input batch is staged; valid rows are committed atomically and invalid rows are quarantined with reason codes.",
      "animation": {
        "duration": 40,
        "nodes": [
          "Receive 10000 payments",
          "Validate required fields and ranges",
          "Route invalid rows to quarantine",
          "Commit valid partition"
        ],
        "steps": [
          "Receive 10000 payments",
          "Validate required fields and ranges",
          "Route invalid rows to quarantine",
          "Commit valid partition"
        ],
        "kind": "schema"
      }
    },
    {
      "title": "Mathematics and measurement",
      "text": "Invalid fraction = rejected / received. Gate publishing on both the rejected fraction and critical-field violations."
    },
    {
      "title": "Implementation example",
      "text": "def valid(row):\n    return isinstance(row.get(\"amount\"), (int, float)) and row[\"amount\"] >= 0 and row.get(\"currency\") in {\"INR\", \"USD\"} and bool(row.get(\"transaction_id\"))"
    },
    {
      "title": "Production failures and mitigation",
      "text": "A schema may pass while the distribution changes. Monitor drift separately. Never automatically coerce malformed IDs.",
      "animation": {
        "duration": 35,
        "nodes": [
          "Receive 10000 payments",
          "Validate required fields and ranges",
          "Detect and isolate",
          "Recover safely"
        ],
        "steps": [
          "Receive 10000 payments",
          "Validate required fields and ranges",
          "A schema may pass while the distribution changes. Monitor drift separately. Never automatically coerce malformed IDs.",
          "Verify output and resume only after validation"
        ],
        "kind": "schema"
      }
    },
    {
      "title": "Assessment",
      "text": "Explain the correctness invariant in this scenario. Identify how a late or invalid input affects the output, propose a monitoring metric, and describe a safe recovery procedure. Compare your proposed approach against the production considerations above."
    }
  ],
  "experiment": {
    "description": "Illustrative scenario: Accepted payments",
    "label": "Invalid payment rows"
  },
  "references": [
    "https://greatexpectations.io/"
  ]
};
c.experiment.calculate=v=>"Accepted payments: "+String(10000 - v*100);
export default c;
