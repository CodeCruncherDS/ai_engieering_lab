export default {
  "id": "model-signatures",
  "topic": "Packaging",
  "title": "Model signatures and input contracts",
  "curriculumConcept": "model signatures",
  "scenario": "Production inference schema",
  "fundamentals": "A model signature describes expected input and output schemas and may also specify inference parameters. It records names, types and sometimes tensor shapes or optional fields. An input example is a concrete representative request, not a universal schema proof. MLflow signatures help enforce model interfaces; application-level validation may impose stricter domain constraints than the signature.",
  "architecture": "Infer a signature from representative features and predictions or declare it explicitly. Persist it with the model artifact and validate at the serving boundary. Distinguish feature semantic contracts, physical schema and runtime conversion rules. Version incompatible changes and test clients against both old and new versions before promotion.",
  "example": "A loan model requires numeric income and integer tenure, plus an optional region field. The teaching validator checks required columns, strict types, unexpected fields and a nonnegative income domain constraint. It partitions valid and invalid requests and demonstrates how an incompatible client payload is rejected before inference.",
  "math": "For every required field f, require presence and type compatibility; for an optional field, validate only if present. A batch passes if all rows satisfy the chosen policy. Strict integer versus number distinction in JavaScript is an educational approximation; real MLflow conversions and pandas dtypes must be tested with actual serving runtime.",
  "code": "from mlflow.models import infer_signature\nimport mlflow.sklearn\npred = model.predict(X_example)\nsignature = infer_signature(X_example, pred)\nwith mlflow.start_run():\n    mlflow.sklearn.log_model(model, name=\"loan_model\",\n        signature=signature, input_example=X_example.head(3))",
  "failure": "Unexpected or missing fields, incompatible dtypes and shape mismatches may break inference or silently reorder features. The alternate sequence disables rejection of extra fields, showing the difference between a strict application contract and a permissive policy. Never assume signature validation catches semantic changes such as dollars becoming cents.",
  "production": "Specify feature ordering, nullable behavior, tensor shape and domain invariants. Add contract tests for missing, extra, malformed and boundary inputs. Keep request validation aligned with feature definitions; test output type and shape. Treat serving parameters, defaults and backward compatibility explicitly.",
  "assessment": "Q: Why is an input example insufficient as a contract? A: It exercises one valid input, but not all allowed shapes or types. Exercise: submit an optional field of incorrect type, remove income, then allow extra columns. Explain which checks a downstream domain validator must still enforce.",
  "experiment": "Edit field definitions and request records; switch strict-extra-field policy. Inspect row-level validation outcomes.",
  "references": [
    "https://mlflow.org/docs/latest/ml/model/signatures/",
    "https://mlflow.org/docs/latest/ml/model/"
  ],
  "choices": {},
  "language": "python"
};
