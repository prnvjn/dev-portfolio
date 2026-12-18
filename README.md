# Pranav Jain · portfolio

Personal portfolio built with React, TypeScript, Vite and Three.js, deployed on Netlify (`npm run build` → `dist`).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Regenerates llms files, then starts the dev server |
| `npm run build` | Regenerates llms files, runs `typecheck`, then builds with Vite |
| `npm run typecheck` | `tsc --noEmit` for the app and for the config/scripts |
| `npm run lint` | ESLint over all `.ts`/`.tsx` files |
| `npm run generate:llms` | Regenerates `public/llms.txt`, `public/llms-full.txt`, `public/resume.json` |
| `npm run preview` | Serves the production build locally |

## Editing content

All text lives in `src/content/`. Components only render it, so editing copy never means touching JSX. Each file is typed against `src/content/types.ts`, so a missing or misspelled field fails `npm run typecheck`.

| What | Where |
| --- | --- |
| Name, email, GitHub, LinkedIn, Instructables, site URL | `src/content/profile.ts` |
| Section labels, headings, hero, focus, contact and button copy | `src/content/site.ts` |
| GitLab experience, earlier roles, education | `src/content/experience.ts` |
| Projects (one file per project) and their order | `src/content/projects/<slug>.ts`, `src/content/projects/index.ts` |
| "How I work" steps | `src/content/howIWork.ts` |
| Now items and the "Updated" date | `src/content/now.ts` |
| Writing entries | `src/content/writing.ts` |
| Stack groups and earlier projects | `src/content/stack.ts` |

### Add a project

1. Copy an existing file in `src/content/projects/`, e.g. `lablaunch.ts`, to `<slug>.ts`.
2. Rename the exported constant and fill in the fields (`slug`, `repo`, `name`, `tagline`, `stack`, `links`, `summary`, `problem`, `approach`, `evals`, optional `evalTable`, `note`, `featured`).
3. Import it in `src/content/projects/index.ts` and add it to the `projects` array where it should appear.

The homepage card, the `/work/<slug>` page and the llms files pick it up automatically. Only one project should have `featured: true`; that one gets the violet tile.

### Add the resume

Put the PDF at `public/resume.pdf` (use a copy without the phone number). The download buttons in the nav and contact tile, and the resume link in `llms.txt`, appear only when that file exists; the check runs at build time in `vite.config.ts`.

### Add writing entries

Add `{ title, href }` objects to `writing` in `src/content/writing.ts`. The Writing section and its nav link stay hidden while the list is empty.

## llms.txt

`public/llms.txt`, `public/llms-full.txt` and `public/resume.json` are generated from `src/content/` by `scripts/generate-llms.ts`. The `predev` and `prebuild` npm scripts run it automatically, including on Netlify, so they can't drift from the site. Don't edit the generated files by hand; change the content files and rebuild. `llms.txt` is linked from the HTML `<head>`.

## Folders

```
src/
  content/            typed site content (single source of truth)
  components/
    ui/               small primitives: Chips, SectionTitle, SocialLinks, AgentGraph, ThanksBurst
    sections/         homepage sections: Hero, Focus, GitLabTile, FeaturedProject, Projects,
                      Experience, HowIWork, Now (+ Writing), Contact, Footer
    layout/           Nav
  pages/              HomePage, ProjectPage, ThanksPage (/thanks)
  three/              Three.js scenes, lazy-loaded: agent graph (hero, contact) and thank-you burst
  styles/             global CSS
  lib/                small helpers (resume flag)
scripts/              build-time generators
public/               static files, including generated llms.txt / llms-full.txt / resume.json
```
