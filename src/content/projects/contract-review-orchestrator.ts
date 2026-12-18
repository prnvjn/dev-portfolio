// Content file. Edit the text here; components read it and never hard-code copy.
import type { Project } from "../types";

export const contractReviewOrchestrator: Project = {
  "slug": "contract-review-orchestrator",
  "repo": "Contract-Review-Orchestrator",
  "name": "Contract review orchestrator",
  "tagline": "A LangGraph state machine that treats the LLM as untrusted and enforces safety in Python middleware.",
  "stack": [
    "FastAPI",
    "LangGraph",
    "Instructor",
    "Pydantic",
    "SQLModel",
    "Streamlit"
  ],
  "links": [
    {
      "label": "GitHub",
      "href": "https://github.com/prnvjn/Contract-Review-Orchestrator"
    }
  ],
  "summary": "A backend that extracts variables from unstructured real-estate contracts, validates them against strict schemas, and pushes milestones to a CRM.",
  "problem": "Contracts hold dates, prices and parcel numbers that downstream systems need as clean, validated data, and a model's output can't be trusted to follow the schema or stay within policy.",
  "approach": [
    "A LangGraph state machine with turn limits runs validate, extract, verify, check safety and sync.",
    "Instructor and Pydantic enforce the schema, retrying on validation errors. Providers are swappable between Anthropic and OpenAI.",
    "A read tool cross-references parcel data with an MLS API; a mocked CRM webhook syncs milestones once data passes all checks."
  ],
  "evals": [
    "Deterministic guardrails rather than prompts: pre-flight document checks, a financial circuit breaker that blocks the CRM write and escalates to human approval when the offer price is over $5,000,000, and a post-flight legal-advice scrubber.",
    "Per-node audit logs and real token usage are stored per contract."
  ]
};
