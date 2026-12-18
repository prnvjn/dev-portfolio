// Content file. Edit the text here; components read it and never hard-code copy.
import type { GitLabExperience, EarlierRole, Education } from "./types";

export const gitlab: GitLabExperience = {
  "company": "GitLab",
  "role": "Associate Backend Engineer · Source Code team",
  "dates": "Aug 2024 – Jul 2026",
  "bullets": [
    "Built and maintained Ruby on Rails REST and GraphQL APIs on GitLab's Source Code team to support third-party developer integrations, improving developer workflow efficiency by 20%.",
    "Optimized PostgreSQL and ActiveRecord queries across core Source Code paths, cutting query execution times by 20% in a large-scale production Rails codebase.",
    "Investigated and fixed high-priority customer-reported Source Code issues (forks, mirroring, and permissions), coordinating directly with Support and Customer Success from root-cause analysis through patch rollout.",
    "Scoped link_forked_project access controls to top-level group maintainers via GroupPolicy and backported security fixes across stable release branches, while enforcing validation-only per-project push mirror limits across CE and EE codebases.",
    "Owned RSpec unit and integration test suites across core Source Code modules, sustaining 90% test coverage and catching GraphQL schema and regression issues before merge."
  ],
  "stats": [
    {
      "value": "+20%",
      "label": "developer workflow efficiency from REST and GraphQL APIs"
    },
    {
      "value": "−20%",
      "label": "query execution time, PostgreSQL and ActiveRecord"
    },
    {
      "value": "90%",
      "label": "RSpec coverage across core Source Code modules"
    }
  ],
  "ai": [
    "Architected an AI-powered retrieval (RAG) system answering questions across internal product documentation, grounding model responses in verified source content.",
    "Built a query-intent classifier that adapts answer depth to question complexity for automated developer support.",
    "Built a local multi-agent code-review harness of 6 specialized Claude agents (planner, reviewer, debugger, RSpec runner) with cost-routed models and strict per-role permissions."
  ]
};

export const earlierRoles: EarlierRole[] = [
  {
    "dates": "Feb 2024 – Aug 2024",
    "role": "Software Engineer (Research Assistant)",
    "org": "University of Texas at Arlington",
    "detail": "Trained models to categorize 20,000+ transaction rows; built React/Tailwind features."
  },
  {
    "dates": "May 2022 – Dec 2023",
    "role": "Web Developer",
    "org": "University of Texas",
    "detail": "Built a real-time React/TypeScript dashboard; turned 7 stakeholders' input into product and UX decisions."
  },
  {
    "dates": "Mar 2020 – Dec 2021",
    "role": "Software Engineer",
    "org": "Akshay Enterprise",
    "detail": "Full-stack React app and RESTful Python API on MongoDB and AWS S3 for media and legal documents."
  }
];

export const education: Education[] = [
  {
    "school": "University of Texas at Arlington",
    "degree": "M.S. Information Systems",
    "date": "Dec 2023"
  },
  {
    "school": "Mumbai University",
    "degree": "B.E. Electronics and Telecommunication",
    "date": "May 2020"
  }
];
