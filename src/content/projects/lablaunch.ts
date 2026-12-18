// Content file. Edit the text here; components read it and never hard-code copy.
import type { Project } from "../types";

export const lablaunch: Project = {
  "slug": "lablaunch",
  "repo": "lablaunch",
  "name": "LabLaunch",
  "tagline": "A CRM and sales-pitch tool for university labs, with sourced research and AI-drafted pitches and decks.",
  "stack": [
    "Next.js",
    "TypeScript",
    "Prisma",
    "SQLite / Postgres (Neon)",
    "OpenRouter",
    "Tavily / Exa"
  ],
  "links": [
    {
      "label": "Live app",
      "href": "https://lablaunch-lemon.vercel.app"
    }
  ],
  "summary": "An internal desk a small team uses to sell a lab program to universities: institutions and contacts, a deal pipeline, follow-ups, and AI help for pitches, emails and a first-meeting deck.",
  "problem": "Selling to universities meant scattered spreadsheets, browser tabs and decks, and pitches that weren't grounded in facts about each campus.",
  "approach": [
    "Universities and contacts with search, filters and CSV import; a kanban pipeline from Lead to Won/Lost; tasks and notes including due today and overdue.",
    "Research on a university calls Tavily or Exa and fills a profile with sources. Pitches, outreach emails and first-meeting decks (view, PPTX, PDF) are drafted from the record.",
    "Every Tavily, Exa and OpenRouter call is logged with feature, model, tokens, cost and credits, with live day, week and month totals."
  ],
  "evals": [
    "Research guardrails: vision and mission are kept only when near-verbatim from the official domain; opportunity signals only when a source names them; facts from another campus are dropped.",
    "A person reviews research before saving, and pitches and decks use only verified facts."
  ]
};
