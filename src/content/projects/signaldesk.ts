// Content file. Edit the text here; components read it and never hard-code copy.
import type { Project } from "../types";

export const signaldesk: Project = {
  "slug": "signaldesk",
  "repo": "signaldesk",
  "name": "SignalDesk ticket API",
  "tagline": "A developer-support ticket API with persistent storage and safe retries.",
  "stack": [
    "Python 3.12",
    "FastAPI",
    "Pydantic",
    "SQLite",
    "GitHub Actions"
  ],
  "links": [],
  "summary": "A developer-support assistant in development. The current release implements its ticket API: persistent storage, validated input, and safe retries.",
  "problem": "Clients retry failed requests. A ticket API must not create duplicates on an identical retry, and must not silently accept changed content under the same key.",
  "approach": [
    "Creates and reads tickets in SQLite, validates required fields and bounds text lengths, and initializes the schema on startup.",
    "A database-enforced unique key recognizes repeated submissions: an identical retry returns the original ID, and changed content under the same key returns 409.",
    "Documentation retrieval, AI-drafted responses and evaluations are the next increment."
  ],
  "evals": [
    "A unittest suite covers retry replay, same-key content conflicts, concurrent submissions, unrelated constraint failures, fresh startup, configuration, and migration that preserves older tickets. GitHub Actions runs it on pushes and pull requests."
  ],
  "note": "The repository is private, so there is no public code link yet."
};
