const c={
  "id": "point-in-time",
  "topic": "Feature stores",
  "title": "Point-in-time joins",
  "sections": [
    {
      "title": "Fundamentals",
      "text": "A point-in-time join selects the latest eligible feature observation at or before each prediction timestamp. Availability time, TTL and entity key must also be respected to avoid leakage."
    },
    {
      "title": "Real-world example: Loan risk modeling",
      "text": "For application at 10:00, balance observed at 09:00 and available at 09:05 is eligible; a balance at 11:00 or arriving at 10:05 is not.",
      "animation": {
        "duration": 40,
        "nodes": [
          "Set application timestamp",
          "Filter future and late-arriving records",
          "Choose latest eligible observation",
          "Join feature to training row"
        ],
        "steps": [
          "Set application timestamp",
          "Filter future and late-arriving records",
          "Choose latest eligible observation",
          "Join feature to training row"
        ],
        "kind": "point-in-time"
      }
    },
    {
      "title": "Mathematics and measurement",
      "text": "Eligible rows satisfy event_time ≤ cutoff and available_time ≤ cutoff; select maximum eligible event_time."
    },
    {
      "title": "Implementation example",
      "text": "def asof(rows, cutoff):\n    eligible = [r for r in rows if r[0] <= cutoff and r[1] <= cutoff]\n    return max(eligible, key=lambda r:r[0], default=None)"
    },
    {
      "title": "Production failures and mitigation",
      "text": "Use deterministic tie-breaking, handle missing matches and enforce feature TTL.",
      "animation": {
        "duration": 35,
        "nodes": [
          "Set application timestamp",
          "Filter future and late-arriving records",
          "Detect and isolate",
          "Recover safely"
        ],
        "steps": [
          "Set application timestamp",
          "Filter future and late-arriving records",
          "Use deterministic tie-breaking, handle missing matches and enforce feature TTL.",
          "Verify output and resume only after validation"
        ],
        "kind": "point-in-time"
      }
    },
    {
      "title": "Assessment",
      "text": "Explain the correctness invariant in this scenario. Identify how a late or invalid input affects the output, propose a monitoring metric, and describe a safe recovery procedure. Compare your proposed approach against the production considerations above."
    }
  ],
  "experiment": {
    "description": "Illustrative scenario: Latest available feature value (10,20,30 at minutes 0,30,60; arrival +5; 0 = no match)",
    "label": "Prediction time (minutes)"
  },
  "references": [
    "https://docs.feast.dev/"
  ]
};
c.experiment.calculate=v=>"Latest available feature value (10,20,30 at minutes 0,30,60; arrival +5; 0 = no match): "+String(v>=65?30:v>=35?20:v>=5?10:0);
export default c;
