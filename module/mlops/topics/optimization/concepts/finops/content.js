export default {
  "id": "finops",
  "topic": "Optimization",
  "title": "FinOps: unit economics and budget",
  "curriculumConcept": "FinOps",
  "scenario": "Monthly inference budget",
  "fundamentals": "FinOps links technical usage to business value. Unit cost measures the cost of delivering a defined useful outcome, not merely the hourly instance price.",
  "architecture": "Collect billing data and successful predictions for the same interval; attribute direct and shared expenses; compare cost per thousand predictions against a budget and quality SLO.",
  "example": "Monthly compute, storage, networking and operational costs sum to 1,500 currency units. With 500,000 successful predictions, the cost per 1,000 is 3. A smaller prediction volume and higher network expense raise it to 9, exceeding the budget. This is synthetic instructional data.",
  "math": "Total = compute + storage + network + operations. Unit cost per 1,000 predictions = 1000 × total / successful predictions.",
  "code": "total_cost = sum(cost_components.values())\nunit_cost = 1000 * total_cost / successful_predictions",
  "failure": "Fewer predictions and larger network charges increase unit cost. A cheap endpoint with poor quality may be expensive per useful outcome.",
  "production": "Use amortized costs, currency normalization, explicit allocation rules and forecast variance; report quality alongside unit cost.",
  "assessment": "How would you allocate shared feature-store expense across model teams?",
  "experiment": "Change the parameters of finops: unit economics and budget and compare the computed outcomes. No external infrastructure is contacted.",
  "references": [
    "https://www.finops.org/framework/",
    "https://docs.cloud.google.com/architecture/framework/sustainability/ai-ml-energy-efficiency/"
  ],
  "choices": {},
  "language": "python"
};
