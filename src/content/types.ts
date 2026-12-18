// Types for all site content. Content files in this folder are checked against these.

export interface LinkItem {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  email: string;
  github: string;
  linkedin: string;
  instructables: string;
  /** X (Twitter) profile URL. The @handle is taken from the last path segment. */
  x: string;
  /** Public path of the resume PDF. Buttons only render when public/resume.pdf exists. */
  resume: string;
  /** Deployed site URL, used for llms.txt and resume.json. */
  siteUrl: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface GitLabExperience {
  company: string;
  role: string;
  dates: string;
  bullets: string[];
  stats: Stat[];
  ai: string[];
}

export interface EarlierRole {
  dates: string;
  role: string;
  org: string;
  detail: string;
}

export interface Education {
  school: string;
  degree: string;
  date: string;
}

export type EvalRow = [label: string, value: string];

export interface Project {
  slug: string;
  repo: string;
  name: string;
  tagline: string;
  featured?: boolean;
  stack: string[];
  links: LinkItem[];
  summary: string;
  problem: string;
  approach: string[];
  evals: string[];
  evalTable?: EvalRow[];
  note?: string;
}

export interface ArchiveProject {
  name: string;
  href: string;
}

export interface HowIWorkStep {
  title: string;
  body: string;
}

export interface NowItem {
  text: string;
}

export interface NowContent {
  updated: string;
  items: NowItem[];
}

export interface WritingEntry {
  title: string;
  href: string;
}

export interface StackGroup {
  group: string;
  items: string;
}

export interface SectionHeading {
  label: string;
  title: string;
  aside?: string;
}

export interface HeroContent {
  eyebrow: string;
  greeting: string;
  headlineLead: string;
  headlineAccent: string;
  headlineTail: string[];
  intro: string;
  primaryCta: string;
  emailCta: string;
  githubCta: string;
}

export interface FocusContent {
  label: string;
  title: string;
  body: string;
  locations: { text: string; note?: string }[];
}

export interface FeaturedLabels {
  label: string;
  evalPanelTitle: string;
  pipelineLabel: string;
  pipeline: string[];
  cta: string;
}

export interface GitLabCaseStudy {
  label: string;
  title: string;
  rows: { label: string; text: string }[];
  /** Index into gitlab.bullets shown in the "Related" row. */
  relatedLabel: string;
  relatedBullet: number;
}

export interface ContactContent {
  heading: SectionHeading;
  label: string;
  title: string;
  formLabel: string;
}

/** Section labels, headings and other UI copy, so text edits never touch JSX. */
export interface SiteCopy {
  social: { title: string; description: string; image: string; imageAlt: string };
  nav: { work: string; experience: string; now: string; writing: string; contact: string; resume: string; menu: string; close: string; skip: string };
  hero: HeroContent;
  focus: FocusContent;
  gitlabTile: { label: string; link: string; summaryBullet: number };
  featured: FeaturedLabels;
  projects: SectionHeading & { caseStudy: string; earlier: string; rows: { problem: string; approach: string; evals: string } };
  experience: SectionHeading & { aiLabel: string; earlierLabel: string };
  gitlabCaseStudy: GitLabCaseStudy;
  howIWork: SectionHeading;
  now: SectionHeading & { nowLabel: string; writingLabel: string; stackLabel: string };
  contact: ContactContent;
  footer: { aiPrefix: string; links: LinkItem[] };
  thanks: {
    label: string;
    title: string;
    body: string;
    home: string;
    work: string;
    caseStudyLabel: string;
    caseStudyCta: string;
  };
  projectPage: { back: string; next: string; notFound: string; backToProjects: string; caseStudySuffix: string };
}
