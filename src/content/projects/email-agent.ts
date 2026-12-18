// Content file. Edit the text here; components read it and never hard-code copy.
import type { Project } from "../types";

export const emailAgent: Project = {
  "slug": "email-agent",
  "repo": "email-agent",
  "name": "Customer-support email agent",
  "tagline": "A 7-stage support email pipeline with a verifier model, human review, and a 20-case eval benchmark.",
  "featured": true,
  "stack": [
    "Python",
    "SQLite",
    "OpenRouter",
    "Gmail API",
    "unittest"
  ],
  "links": [
    {
      "label": "GitHub",
      "href": "https://github.com/prnvjn/email-agent"
    }
  ],
  "summary": "A customer-support email agent for a fictional goods store, built with real model APIs and local order records. Replies are assembled from approved sentences, checked by a separate verifier model, and escalated to a human review queue when anything is uncertain.",
  "problem": "Support inboxes mix order-status questions, refund requests and upset customers. A model that answers all of them freely can invent facts or promise a refund it shouldn't.",
  "approach": [
    "Seven stages: parse, extract into a fixed JSON schema, decide with deterministic routing, retrieve only the sender's records, compose by selecting approved sentences, verify with a separate model, then deliver or escalate.",
    "Ambiguous thread boundaries, unknown or multiple intents, missing records and upset customers go to a durable review queue with the input, evidence, blocked draft and a next step for a human.",
    "Identical inputs return the saved result without repeating model calls. Models are configured per role, so providers can be swapped."
  ],
  "evals": [
    "A 20-email benchmark measuring extraction accuracy, escalation precision and recall, and unsupported-claim rate.",
    "Send gates: extraction confidence ≥ 0.90 and independent verification confidence ≥ 0.95, supported facts, a permitted next step, and no upset customer.",
    "Refunds: above $20 go to human review; $20 or below are eligible for a verified policy reply. The agent never approves or executes a refund.",
    "JSONL telemetry records tokens, cost and latency for every model call."
  ],
  "evalTable": [
    [
      "Eval cases",
      "20"
    ],
    [
      "Extraction gate",
      "confidence ≥ 0.90"
    ],
    [
      "Verification gate",
      "confidence ≥ 0.95"
    ],
    [
      "Refunds over $20",
      "human review"
    ]
  ]
};
