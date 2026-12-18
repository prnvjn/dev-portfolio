// Content file. Edit the text here; components read it and never hard-code copy.
import type { Project } from "../types";

export const outboundIq: Project = {
  "slug": "outbound-iq",
  "repo": "outbound-iq",
  "name": "OutboundIQ",
  "tagline": "Institute research, pitch decks and an outreach workflow that waits for a human to approve.",
  "stack": [
    "FastAPI",
    "LangGraph",
    "PostgreSQL 16",
    "Next.js 14",
    "Docker Compose"
  ],
  "links": [],
  "summary": "An institute directory with research briefs and pitch/SBR deck exports behind a Next.js dashboard, plus a chat copilot with read-only tools.",
  "problem": "Outreach to many institutes needs research, a tailored draft and a person checking every message before it goes out, and pending approvals must survive restarts.",
  "approach": [
    "Imports institute data, researches contacts and placement facts with sources, and exports three-slide pitch and SBR decks.",
    "Outreach is a durable LangGraph workflow: draft, pause for a human, then approve, edit or reject. Pending approvals are kept in Postgres checkpoints across restarts, and concurrent resumes of the same thread are rejected."
  ],
  "evals": [
    "Implementation review: four findings resolved, each with regression checks.",
    "Draft generation is currently deterministic mock text, and sending writes the message to the log."
  ],
  "note": "The repository is private, so there is no public code link yet."
};
