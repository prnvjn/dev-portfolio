// Content file. Section labels, headings and UI copy for the site.
import type { SiteCopy } from "./types";

export const site: SiteCopy = {
  // Link previews on X, LinkedIn, Slack, etc. The image is public/og.png (npm run generate:og).
  social: {
    title: "Pranav Jain · Backend & AI engineer",
    description: "Ex-GitLab backend engineer building AI agents and the evals that decide what ships.",
    image: "/og.png",
    imageAlt: "Pranav Jain, Forward Deployed & AI Engineer, pranavdev.netlify.app",
  },
  nav: {
    work: "Work",
    experience: "Experience",
    now: "Now",
    writing: "Writing",
    contact: "Contact",
    resume: "Download resume",
    menu: "Menu",
    close: "Close",
    skip: "Skip to content",
  },
  hero: {
    eyebrow: "Ex-GitLab · Backend → AI engineering",
    greeting: "Hi, I'm Pranav.",
    headlineLead: "I build ",
    headlineAccent: "AI agents",
    headlineTail: [" that", "customers can rely on."],
    intro:
      "Backend engineer from GitLab's Source Code team, now building LLM pipelines, agent workflows and the evals that decide when a model is allowed to act.",
    primaryCta: "See my work",
    emailCta: "Email me",
    githubCta: "GitHub",
  },
  focus: {
    label: "Current focus",
    title: "Forward Deployed & AI Engineer roles",
    body: "Taking customer problems from first call to a working, evaluated AI system in production.",
    locations: [
      { text: "San Francisco" },
      { text: "Germany · Netherlands · Luxembourg", note: "visa sponsorship" },
    ],
  },
  gitlabTile: { label: "Experience", link: "Full GitLab experience ↓", summaryBullet: 2 },
  featured: {
    label: "Featured project",
    evalPanelTitle: "Eval harness · 20 cases",
    pipelineLabel: "Pipeline",
    pipeline: ["parse", "extract", "decide", "retrieve", "compose", "verify", "deliver"],
    cta: "Read the case study",
  },
  projects: {
    label: "Selected work",
    title: "Projects, written up as case studies",
    aside: "Problem · Approach · Evals",
    caseStudy: "Full case study →",
    earlier: "Earlier projects:",
    rows: { problem: "Problem", approach: "Approach", evals: "Evals" },
  },
  experience: {
    label: "Experience",
    title: "GitLab, Source Code team",
    aiLabel: "AI work at GitLab",
    earlierLabel: "Earlier roles & education",
  },
  gitlabCaseStudy: {
    label: "Case study · customer-reported issues",
    title: "Forks, mirroring and permissions",
    rows: [
      { label: "Situation", text: "High-priority issues reported by customers in Source Code: forks, mirroring, and permissions." },
      { label: "What I did", text: "Investigated and fixed them, coordinating directly with Support and Customer Success from root-cause analysis through patch rollout." },
    ],
    relatedLabel: "Related",
    relatedBullet: 3,
  },
  howIWork: { label: "How I work with customers", title: "From a support ticket to a shipped fix" },
  now: {
    label: "Now",
    title: "What I'm working on",
    nowLabel: "Now",
    writingLabel: "Writing",
    stackLabel: "Stack",
  },
  contact: {
    heading: { label: "Contact", title: "Let's talk" },
    label: "Email",
    title: "Have a customer problem worth automating?",
    formLabel: "Send a message",
  },
  footer: {
    aiPrefix: "For AI agents:",
    links: [
      { label: "llms.txt", href: "/llms.txt" },
      { label: "resume.json", href: "/resume.json" },
    ],
  },
  thanks: {
    label: "Message sent",
    title: "Thanks for the message.",
    body: "I'll reply soon. In the meantime, have a look at some of my work.",
    home: "Back home",
    work: "See the work",
    caseStudyLabel: "Case study",
    caseStudyCta: "Read",
  },
  projectPage: {
    back: "← All projects",
    next: "Next:",
    notFound: "Project not found",
    backToProjects: "Back to projects",
    caseStudySuffix: "case study",
  },
};
