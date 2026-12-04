const c={
  "id": "feast",
  "topic": "Feature stores",
  "title": "Feast",
  "sections": [
    {
      "title": "Fundamentals",
      "text": "Feast defines feature views, entities and sources; offline retrieval builds historical training data while online retrieval serves latest materialized values. Feast does not replace transformation orchestration."
    },
    {
      "title": "Real-world example: Real-time fraud scoring",
      "text": "Account transaction counts are computed upstream and exposed by account ID. Historical retrieval uses event timestamps; online materialization copies eligible values to a low-latency store.",
      "animation": {
        "duration": 40,
        "nodes": [
          "Register account feature view",
          "Build historical training dataset",
          "Materialize latest values",
          "Retrieve online by account ID"
        ],
        "steps": [
          "Register account feature view",
          "Build historical training dataset",
          "Materialize latest values",
          "Retrieve online by account ID"
        ],
        "kind": "feast"
      }
    },
    {
      "title": "Mathematics and measurement",
      "text": "Freshness = request time − feature event time."
    },
    {
      "title": "Implementation example",
      "text": "from feast import FeatureStore\nstore = FeatureStore(repo_path=\"feature_repo\")\nfeatures = store.get_online_features(features=[\"account_stats:txn_count\"], entity_rows=[{\"account_id\": 42}]).to_dict()"
    },
    {
      "title": "Production failures and mitigation",
      "text": "Monitor stale values, missing entity keys, source schema and materialization failures.",
      "animation": {
        "duration": 35,
        "nodes": [
          "Register account feature view",
          "Build historical training dataset",
          "Detect and isolate",
          "Recover safely"
        ],
        "steps": [
          "Register account feature view",
          "Build historical training dataset",
          "Monitor stale values, missing entity keys, source schema and materialization failures.",
          "Verify output and resume only after validation"
        ],
        "kind": "feast"
      }
    },
    {
      "title": "Assessment",
      "text": "Explain the correctness invariant in this scenario. Identify how a late or invalid input affects the output, propose a monitoring metric, and describe a safe recovery procedure. Compare your proposed approach against the production considerations above."
    }
  ],
  "experiment": {
    "description": "Illustrative scenario: Staleness violation (15 minute SLA)",
    "label": "Minutes since feature update"
  },
  "references": [
    "https://docs.feast.dev/"
  ]
};
c.experiment.calculate=v=>"Staleness violation (15 minute SLA): "+String(v>15?1:0);
export default c;
