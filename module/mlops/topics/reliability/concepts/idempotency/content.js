export default {
  "id": "idempotency",
  "topic": "Reliability",
  "title": "Idempotent prediction writes",
  "curriculumConcept": "idempotency",
  "scenario": "Duplicate queue delivery",
  "fundamentals": "At-least-once delivery can repeat an operation after a lost acknowledgement. An idempotency key binds an operation to its canonical payload and durable result.",
  "architecture": "Atomically insert the key and business effect in a transaction, store the result, and acknowledge only after commit. Repeated identical payloads return the existing result; conflicting payloads fail.",
  "example": "Four deliveries contain keys A, B, A, A. The third repeats A’s original payload; the fourth conflicts with it. The ledger commits two effects, serves one replay, and rejects one conflict. Disabling deduplication commits all four. This is synthetic instructional data.",
  "math": "For a key k, successful effects ≤ 1 when unique-key insertion and effect commit are atomic.",
  "code": "INSERT INTO prediction_results (request_id, payload_digest, result)\nVALUES (:request_id, :digest, :result)\nON CONFLICT (request_id) DO NOTHING;\n-- Read existing digest and compare before returning.",
  "failure": "Disabling enforcement produces repeated effects. A lookup followed by an independent insert is unsafe under concurrent delivery.",
  "production": "Use a durable unique constraint or transactional outbox; choose a retention window longer than maximum replay horizon. The simulation is serial, not a concurrency proof.",
  "assessment": "Explain why exactly-once broker delivery does not guarantee exactly-once external side effects.",
  "experiment": "Change the parameters of idempotent prediction writes and compare the computed outcomes. No external infrastructure is contacted.",
  "references": [
    "https://docs.cloud.google.com/architecture/framework/perspectives/ai-ml/reliability",
    "https://docs.aws.amazon.com/wellarchitected/2022-03-31/framework/rel_mitigate_interaction_failure_limit_retries.html"
  ],
  "choices": {},
  "language": "sql"
};
