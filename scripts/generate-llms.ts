/**
 * Generates public/llms.txt, public/llms-full.txt and public/resume.json from src/content.
 * Runs automatically before dev and build (see "predev"/"prebuild" in package.json),
 * so these files always match the site content. Do not edit the generated files by hand.
 */
import { existsSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { profile } from "../src/content/profile";
import { site } from "../src/content/site";
import { gitlab, earlierRoles, education } from "../src/content/experience";
import { projects } from "../src/content/projects";
import { howIWork } from "../src/content/howIWork";
import { now } from "../src/content/now";
import { writing } from "../src/content/writing";
import { stack, archive } from "../src/content/stack";

const publicDir = fileURLToPath(new URL("../public/", import.meta.url));
const base = profile.siteUrl.replace(/\/$/, "");
const hasResume = existsSync(`${publicDir}resume.pdf`);
const url = (path: string) => `${base}${path}`;

const roles = site.focus.title;
const locations = site.focus.locations
  .map((l) => (l.note ? `${l.text} (with ${l.note})` : l.text))
  .join("; ");
const who = profile.name;
const summary = `${who}: ${site.hero.intro} Seeking ${roles}: ${locations}.`;

function llmsTxt(): string {
  const lines: string[] = [
    `# ${profile.name}`,
    "",
    `> ${summary}`,
    "",
    `Portfolio site: ${base}/. Full profile in plain text: [llms-full.txt](${url("/llms-full.txt")}). Structured resume: [resume.json](${url("/resume.json")}).`,
    "",
    "## Pages",
    "",
    `- [Home](${base}/): overview, GitLab experience, selected work, how he works with customers, and contact`,
    ...projects.map((p) => `- [${p.name} case study](${url(`/work/${p.slug}`)}): ${p.tagline}`),
    "",
    "## Experience",
    "",
    `- ${gitlab.company}, ${gitlab.role} (${gitlab.dates})`,
    ...earlierRoles.map((r) => `- ${r.org}, ${r.role} (${r.dates})`),
    "",
    "## Profiles",
    "",
    `- [GitHub](${profile.github})`,
    `- [LinkedIn](${profile.linkedin})`,
    `- [Instructables](${profile.instructables})`,
    `- [X](${profile.x})`,
    ...(hasResume ? [`- [Resume (PDF)](${url(profile.resume)})`] : []),
    "",
    "## Contact",
    "",
    `- Email: ${profile.email}`,
    "",
  ];
  return lines.join("\n");
}

function llmsFullTxt(): string {
  const L: string[] = [];
  const h = (t: string) => L.push("", `## ${t}`, "");
  L.push(`# ${profile.name}`, "", `> ${summary}`);

  h("Roles sought");
  L.push(`- ${roles}`, `- Locations: ${locations}`);

  h("Summary");
  L.push(site.hero.intro, "", site.focus.body);

  h(`Experience: ${gitlab.company}, ${gitlab.role} (${gitlab.dates})`);
  L.push(...gitlab.bullets.map((b) => `- ${b}`));
  L.push("", "Highlights:");
  L.push(...gitlab.stats.map((s) => `- ${s.value}: ${s.label}`));
  L.push("", "AI work at GitLab:");
  L.push(...gitlab.ai.map((b) => `- ${b}`));

  h("Earlier roles");
  L.push(...earlierRoles.map((r) => `- ${r.role}, ${r.org} (${r.dates}): ${r.detail}`));

  h("Education");
  L.push(...education.map((e) => `- ${e.degree}, ${e.school} (${e.date})`));

  h("Projects");
  for (const p of projects) {
    L.push(`### ${p.name}${p.featured ? " (featured)" : ""}`, "", p.tagline, "", p.summary, "");
    L.push(`- Stack: ${p.stack.join(", ")}`);
    L.push(`- Case study: ${url(`/work/${p.slug}`)}`);
    if (p.links.length) L.push(`- Links: ${p.links.map((l) => `${l.label}: ${l.href}`).join("; ")}`);
    if (p.note) L.push(`- Note: ${p.note}`);
    L.push("", `Problem: ${p.problem}`, "", "Approach:");
    L.push(...p.approach.map((a) => `- ${a}`));
    if (p.evals.length) {
      L.push("", "Evaluation:");
      L.push(...p.evals.map((e) => `- ${e}`));
    }
    if (p.evalTable) L.push(...p.evalTable.map(([k, v]) => `- ${k}: ${v}`));
    L.push("");
  }
  if (archive.length) {
    L.push("Earlier projects:");
    L.push(...archive.map((a) => `- ${a.name}: ${a.href}`));
  }

  h(site.howIWork.title);
  L.push(...howIWork.map((s, i) => `${i + 1}. ${s.title}: ${s.body}`));

  h(`Now (${now.updated})`);
  L.push(...now.items.map((n) => `- ${n.text}`));

  if (writing.length) {
    h("Writing");
    L.push(...writing.map((w) => `- ${w.title}: ${w.href}`));
  }

  h("Stack");
  L.push(...stack.map((s) => `- ${s.group}: ${s.items}`));

  h("Contact");
  L.push(`- Email: ${profile.email}`, `- GitHub: ${profile.github}`, `- LinkedIn: ${profile.linkedin}`, `- X: ${profile.x}`, `- Website: ${base}/`);
  if (hasResume) L.push(`- Resume (PDF): ${url(profile.resume)}`);
  L.push("");
  return L.join("\n");
}

const lastSegment = (u: string) => u.replace(/\/$/, "").split("/").pop() ?? "";

function resumeJson(): string {
  const data = {
    $schema: "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json",
    basics: {
      name: profile.name,
      label: roles,
      email: profile.email,
      url: `${base}/`,
      summary: `${site.hero.intro} Seeking ${roles}: ${locations}.`,
      profiles: [
        { network: "GitHub", username: lastSegment(profile.github), url: profile.github },
        { network: "LinkedIn", username: lastSegment(profile.linkedin), url: profile.linkedin },
        { network: "Instructables", username: lastSegment(profile.instructables), url: profile.instructables },
        { network: "X", username: lastSegment(profile.x), url: profile.x },
      ],
    },
    work: [
      {
        name: gitlab.company,
        position: gitlab.role,
        startDate: "2024-08",
        endDate: "2026-07",
        highlights: [...gitlab.bullets, ...gitlab.ai],
      },
      ...earlierRoles.map((r) => ({ name: r.org, position: r.role, summary: `${r.dates}: ${r.detail}` })),
    ],
    education: education.map((e) => ({ institution: e.school, studyType: e.degree, endDate: e.date })),
    skills: stack.map((s) => ({ name: s.group, keywords: s.items.split(" · ") })),
    projects: projects.map((p) => ({
      name: p.name,
      description: p.summary,
      keywords: p.stack,
      url: p.links[0]?.href ?? url(`/work/${p.slug}`),
      highlights: [...p.approach, ...p.evals, ...(p.evalTable ?? []).map(([k, v]) => `${k}: ${v}`)],
    })),
    meta: { source: "Generated from src/content by scripts/generate-llms.ts", website: `${base}/` },
  };
  return `${JSON.stringify(data, null, 2)}\n`;
}

const outputs: Record<string, string> = {
  "llms.txt": llmsTxt(),
  "llms-full.txt": llmsFullTxt(),
  "resume.json": resumeJson(),
};
for (const [file, body] of Object.entries(outputs)) writeFileSync(`${publicDir}${file}`, body);
console.log(`Generated ${Object.keys(outputs).join(", ")} in public/`);
