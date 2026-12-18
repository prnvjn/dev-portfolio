// Content file. Edit the text here; components read it and never hard-code copy.
import type { StackGroup, ArchiveProject } from "./types";

export const stack: StackGroup[] = [
  {
    "group": "Backend & data",
    "items": "Ruby on Rails · Python · FastAPI · Node.js · REST/GraphQL · Postgres · SQLite"
  },
  {
    "group": "AI / LLM",
    "items": "Claude API · OpenRouter · Ollama · RAG · LangGraph · Instructor/Pydantic · evals"
  },
  {
    "group": "Frontend",
    "items": "React · TypeScript · Next.js · Tailwind CSS"
  },
  {
    "group": "Testing & infra",
    "items": "RSpec · unittest · CI/CD · Grafana · Docker · Kubernetes · AWS · GCP"
  }
];

export const archive: ArchiveProject[] = [
  {
    "name": "Creator Verse",
    "href": "https://github.com/prnvjn/codepath-web103-prework"
  },
  {
    "name": "Portfolio Tracker",
    "href": "https://github.com/prnvjn/asset-calculator"
  },
  {
    "name": "Food Truck Locator",
    "href": "https://github.com/prnvjn/food-truck-app"
  }
];
