# MLOps reference module

Every concept requires detailed theory, contextual 30–60 second explainers without a playlist, separate experiments, real-world examples, implementation, failure analysis, assessments and verified references. No fixed animation count. Preserve other domains. Canary is the initial vertical slice; all other concepts remain pending. Generic scene rendering is provisional and must be replaced by concept-specific visuals before acceptance.

Concept ownership: module/mlops/topics/<topic>/concepts/<concept>/index.js. Keep concept-specific content, learn and experiment files inside that concept directory as implementation expands. Topic indexes export only their own concepts; topics/index.js aggregates them. No flat module-level concepts directory.

Single hierarchy: all topic overview content resides in topics/<topic>/content.js. The topics registry also exports the ordered lesson catalog for existing routes. Do not recreate module/mlops/lessons/.
