// Site content. Facts come from the latest resume, the approved GitLab bullets,
// and each project's README. Anything in [brackets] is a placeholder to fill in.

export const profile = {
  name: "Pranav Jain",
  email: "prnvjn.dev@gmail.com",
  github: "https://github.com/prnvjn",
  linkedin: "https://www.linkedin.com/in/prnvjn",
  instructables: "https://www.instructables.com/member/pranavthegreat/",
  // Placeholder: add a copy of the resume WITHOUT the phone number at public/resume.pdf
  resume: "/resume.pdf",
};

export const gitlab = {
  company: "GitLab",
  role: "Associate Backend Engineer · Source Code team",
  dates: "Aug 2024 – Jul 2026",
  bullets: [
    "Built and maintained Ruby on Rails REST and GraphQL APIs on GitLab's Source Code team to support third-party developer integrations, improving developer workflow efficiency by 20%.",
    "Optimized PostgreSQL and ActiveRecord queries across core Source Code paths, cutting query execution times by 20% in a large-scale production Rails codebase.",
    "Investigated and fixed high-priority customer-reported Source Code issues (forks, mirroring, and permissions), coordinating directly with Support and Customer Success from root-cause analysis through patch rollout.",
    "Scoped link_forked_project access controls to top-level group maintainers via GroupPolicy and backported security fixes across stable release branches, while enforcing validation-only per-project push mirror limits across CE and EE codebases.",
    "Owned RSpec unit and integration test suites across core Source Code modules, sustaining 90% test coverage and catching GraphQL schema and regression issues before merge.",
  ],
  stats: [
    { value: "+20%", label: "developer workflow efficiency from REST and GraphQL APIs" },
    { value: "−20%", label: "query execution time, PostgreSQL and ActiveRecord" },
    { value: "90%", label: "RSpec coverage across core Source Code modules" },
  ],
  ai: [
    "Architected an AI-powered retrieval (RAG) system answering questions across internal product documentation, grounding model responses in verified source content.",
    "Built a query-intent classifier that adapts answer depth to question complexity for automated developer support.",
    "Built a local multi-agent code-review harness of 6 specialized Claude agents (planner, reviewer, debugger, RSpec runner) with cost-routed models and strict per-role permissions.",
  ],
};

export const earlierRoles = [
  { dates: "Feb 2024 – Aug 2024", role: "Software Engineer (Research Assistant)", org: "University of Texas at Arlington", detail: "Trained models to categorize 20,000+ transaction rows; built React/Tailwind features." },
  { dates: "May 2022 – Dec 2023", role: "Web Developer", org: "University of Texas", detail: "Built a real-time React/TypeScript dashboard; turned 7 stakeholders' input into product and UX decisions." },
  { dates: "Mar 2020 – Dec 2021", role: "Software Engineer", org: "Akshay Enterprise", detail: "Full-stack React app and RESTful Python API on MongoDB and AWS S3 for media and legal documents." },
];

export const education = [
  { school: "University of Texas at Arlington", degree: "M.S. Information Systems", date: "Dec 2023" },
  { school: "Mumbai University", degree: "B.E. Electronics and Telecommunication", date: "May 2020" },
];

export const projects = [
  {
    slug: "email-agent",
    repo: "email-agent",
    name: "Customer-support email agent",
    tagline: "A 7-stage support email pipeline with a verifier model, human review, and a 20-case eval benchmark.",
    featured: true,
    stack: ["Python", "SQLite", "OpenRouter", "Gmail API", "unittest"],
    links: [{ label: "GitHub", href: "https://github.com/prnvjn/email-agent" }],
    summary:
      "A customer-support email agent for a fictional goods store, built with real model APIs and local order records. Replies are assembled from approved sentences, checked by a separate verifier model, and escalated to a human review queue when anything is uncertain.",
    problem:
      "Support inboxes mix order-status questions, refund requests and upset customers. A model that answers all of them freely can invent facts or promise a refund it shouldn't.",
    approach: [
      "Seven stages: parse, extract into a fixed JSON schema, decide with deterministic routing, retrieve only the sender's records, compose by selecting approved sentences, verify with a separate model, then deliver or escalate.",
      "Ambiguous thread boundaries, unknown or multiple intents, missing records and upset customers go to a durable review queue with the input, evidence, blocked draft and a next step for a human.",
      "Identical inputs return the saved result without repeating model calls. Models are configured per role, so providers can be swapped.",
    ],
    evals: [
      "A 20-email benchmark measuring extraction accuracy, escalation precision and recall, and unsupported-claim rate.",
      "Send gates: extraction confidence ≥ 0.90 and independent verification confidence ≥ 0.95, supported facts, a permitted next step, and no upset customer.",
      "Refunds: above $20 go to human review; $20 or below are eligible for a verified policy reply. The agent never approves or executes a refund.",
      "JSONL telemetry records tokens, cost and latency for every model call.",
    ],
    evalTable: [
      ["Eval cases", "20"],
      ["Extraction gate", "confidence ≥ 0.90"],
      ["Verification gate", "confidence ≥ 0.95"],
      ["Refunds over $20", "human review"],
      ["Extraction accuracy", "[score]"],
      ["Escalation precision / recall", "[score]"],
      ["Unsupported-claim rate", "[score]"],
    ],
    result: "[result: fill in after running the 20-case benchmark]",
  },
  {
    slug: "lablaunch",
    repo: "lablaunch",
    name: "LabLaunch",
    tagline: "A CRM and sales-pitch tool for university labs, with sourced research and AI-drafted pitches and decks.",
    stack: ["Next.js", "TypeScript", "Prisma", "SQLite / Postgres (Neon)", "OpenRouter", "Tavily / Exa"],
    links: [{ label: "Live app", href: "https://lablaunch-lemon.vercel.app" }],
    summary:
      "An internal desk a small team uses to sell a lab program to universities: institutions and contacts, a deal pipeline, follow-ups, and AI help for pitches, emails and a first-meeting deck.",
    problem:
      "Selling to universities meant scattered spreadsheets, browser tabs and decks, and pitches that weren't grounded in facts about each campus.",
    approach: [
      "Universities and contacts with search, filters and CSV import; a kanban pipeline from Lead to Won/Lost; tasks and notes including due today and overdue.",
      "Research on a university calls Tavily or Exa and fills a profile with sources. Pitches, outreach emails and first-meeting decks (view, PPTX, PDF) are drafted from the record.",
      "Every Tavily, Exa and OpenRouter call is logged with feature, model, tokens, cost and credits, with live day, week and month totals.",
    ],
    evals: [
      "Research guardrails: vision and mission are kept only when near-verbatim from the official domain; opportunity signals only when a source names them; facts from another campus are dropped.",
      "A person reviews research before saving, and pitches and decks use only verified facts.",
      "Fact-check rate: [score].",
    ],
    result: "[result: e.g. time to prepare a first-meeting deck, before vs after]",
  },
  {
    slug: "contract-review-orchestrator",
    repo: "Contract-Review-Orchestrator",
    name: "Contract review orchestrator",
    tagline: "A LangGraph state machine that treats the LLM as untrusted and enforces safety in Python middleware.",
    stack: ["FastAPI", "LangGraph", "Instructor", "Pydantic", "SQLModel", "Streamlit"],
    links: [{ label: "GitHub", href: "https://github.com/prnvjn/Contract-Review-Orchestrator" }],
    summary:
      "A backend that extracts variables from unstructured real-estate contracts, validates them against strict schemas, and pushes milestones to a CRM.",
    problem:
      "Contracts hold dates, prices and parcel numbers that downstream systems need as clean, validated data, and a model's output can't be trusted to follow the schema or stay within policy.",
    approach: [
      "A LangGraph state machine with turn limits runs validate, extract, verify, check safety and sync.",
      "Instructor and Pydantic enforce the schema, retrying on validation errors. Providers are swappable between Anthropic and OpenAI.",
      "A read tool cross-references parcel data with an MLS API; a mocked CRM webhook syncs milestones once data passes all checks.",
    ],
    evals: [
      "Deterministic guardrails rather than prompts: pre-flight document checks, a financial circuit breaker that blocks the CRM write and escalates to human approval when the offer price is over $5,000,000, and a post-flight legal-advice scrubber.",
      "Per-node audit logs and real token usage are stored per contract.",
      "Guardrail pass rate: [score].",
    ],
    result: "[result]",
  },
  {
    slug: "outbound-iq",
    repo: "outbound-iq",
    name: "OutboundIQ",
    tagline: "Institute research, pitch decks and an outreach workflow that waits for a human to approve.",
    stack: ["FastAPI", "LangGraph", "PostgreSQL 16", "Next.js 14", "Docker Compose"],
    links: [],
    summary:
      "An institute directory with research briefs and pitch/SBR deck exports behind a Next.js dashboard, plus a chat copilot with read-only tools.",
    problem:
      "Outreach to many institutes needs research, a tailored draft and a person checking every message before it goes out, and pending approvals must survive restarts.",
    approach: [
      "Imports institute data, researches contacts and placement facts with sources, and exports three-slide pitch and SBR decks.",
      "Outreach is a durable LangGraph workflow: draft, pause for a human, then approve, edit or reject. Pending approvals are kept in Postgres checkpoints across restarts, and concurrent resumes of the same thread are rejected.",
    ],
    evals: [
      "Implementation review: four findings resolved, each with regression checks.",
      "Draft generation is currently deterministic mock text, and sending writes the message to the log.",
    ],
    result: "[result]",
    note: "The repository is private, so there is no public code link yet.",
  },
  {
    slug: "signaldesk",
    repo: "signaldesk",
    name: "SignalDesk ticket API",
    tagline: "A developer-support ticket API with persistent storage and safe retries.",
    stack: ["Python 3.12", "FastAPI", "Pydantic", "SQLite", "GitHub Actions"],
    links: [],
    summary:
      "A developer-support assistant in development. The current release implements its ticket API: persistent storage, validated input, and safe retries.",
    problem:
      "Clients retry failed requests. A ticket API must not create duplicates on an identical retry, and must not silently accept changed content under the same key.",
    approach: [
      "Creates and reads tickets in SQLite, validates required fields and bounds text lengths, and initializes the schema on startup.",
      "A database-enforced unique key recognizes repeated submissions: an identical retry returns the original ID, and changed content under the same key returns 409.",
      "Documentation retrieval, AI-drafted responses and evaluations are the next increment.",
    ],
    evals: [
      "A unittest suite covers retry replay, same-key content conflicts, concurrent submissions, unrelated constraint failures, fresh startup, configuration, and migration that preserves older tickets. GitHub Actions runs it on pushes and pull requests.",
    ],
    result: "[result]",
    note: "The repository is private, so there is no public code link yet.",
  },
  {
    slug: "rag-api",
    repo: "rag_api",
    name: "Local RAG API",
    tagline: "A local retrieval-augmented generation API that keeps documents on the machine.",
    stack: ["FastAPI", "ChromaDB", "Ollama", "Pydantic"],
    links: [{ label: "GitHub", href: "https://github.com/prnvjn/rag_api" }],
    summary:
      "A localized RAG system that stores personal profiles or documents and answers questions about them with a local LLM.",
    problem:
      "Question answering over private documents shouldn't require sending them to an external service.",
    approach: [
      "POST /documents chunks text and stores it in a local ChromaDB vector store with metadata; GET /ask retrieves relevant chunks and answers with a local model, optionally filtered by user.",
      "Embeddings use nomic-embed-text and answers use a local chat model through Ollama.",
    ],
    evals: ["Retrieval hit rate: [score]. Answer groundedness: [score]."],
    result: "[result]",
  },
];

export const archive = [
  { name: "Creator Verse", href: "https://github.com/prnvjn/codepath-web103-prework" },
  { name: "Portfolio Tracker", href: "https://github.com/prnvjn/asset-calculator" },
  { name: "Food Truck Locator", href: "https://github.com/prnvjn/food-truck-app" },
];

export const howIWork = [
  {
    title: "Start from the customer's report",
    body: "At GitLab I investigated high-priority customer-reported Source Code issues in forks, mirroring and permissions, working directly with Support and Customer Success. FDE work starts the same way: with the problem as the customer describes it.",
  },
  {
    title: "Follow it to root cause, then to rollout",
    body: "I coordinated those issues from root-cause analysis through patch rollout, and backported security fixes across stable release branches. Shipping means the fix reaches the people who reported it.",
  },
  {
    title: "Put a human where the model is unsure",
    body: "My agents use confidence gates, deterministic guardrails and review queues, so uncertain or high-stakes cases go to a person instead of being answered anyway.",
  },
  {
    title: "Show how it was evaluated",
    body: "Each project lists its eval setup and gates. Where I haven't measured a number yet, the site says so with a placeholder rather than a guess.",
  },
];

export const now = [
  { text: "Building an eval harness for a contract-review orchestrator", todo: "[confirm]" },
  { text: "Learning agent memory systems for a local memory engine for AI agents" },
  { text: "Taking an agentic AI systems course" },
  { text: "Building outreach tooling for founder emails (drafts only)" },
];

export const writing = [
  { title: "[Post title: e.g. How I evaluated a support email agent]", href: "[link]" },
  { title: "[Post title: e.g. Designing human handoffs for LLM pipelines]", href: "[link]" },
  { title: "[Tweet or thread about something I built]", href: "[link]" },
];

export const stack = [
  { group: "Backend & data", items: "Ruby on Rails · Python · FastAPI · Node.js · REST/GraphQL · Postgres · SQLite" },
  { group: "AI / LLM", items: "Claude API · OpenRouter · Ollama · RAG · LangGraph · Instructor/Pydantic · evals" },
  { group: "Frontend", items: "React · TypeScript · Next.js · Tailwind CSS" },
  { group: "Testing & infra", items: "RSpec · unittest · CI/CD · Grafana · Docker · Kubernetes · AWS · GCP" },
];
