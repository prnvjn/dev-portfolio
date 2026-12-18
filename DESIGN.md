---
name: Pranav Jain portfolio (bento direction)
description: Warm bento-grid portfolio for an ex-GitLab backend engineer building evaluated AI agents, with editorial case studies.
colors:
  canvas: "#eceae4"
  surface: "#fbfaf7"
  surface-muted: "#f1efe9"
  border: "#e1ded6"
  ink: "#17171a"
  ink-soft: "#55524b"
  ink-muted: "#6b6860"
  lime: "#d8f36a"
  lime-border: "#cbe85a"
  violet: "#6d5dfc"
  orange: "#ff8a4c"
  on-dark: "#f4f2ec"
  on-dark-muted: "#bdbab1"
  placeholder: "#a35a00"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "4rem"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 800
    letterSpacing: "-0.02em"
  case-title:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "2.875rem"
    fontWeight: 400
    lineHeight: 1.02
  body:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.71875rem"
    letterSpacing: "0.08em"
rounded:
  chip: "999px"
  inner: "16px"
  tile: "28px"
spacing:
  tile-gap: "16px"
  tile-pad: "32px"
components:
  tile:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
    padding: "{spacing.tile-pad}"
  tile-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.tile}"
  tile-lime:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
  tile-violet:
    backgroundColor: "{colors.violet}"
    textColor: "#ffffff"
    rounded: "{rounded.tile}"
  button-primary:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.ink}"
    rounded: "{rounded.chip}"
  chip:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.ink}"
    rounded: "{rounded.chip}"
---

# Design System: Pranav Jain portfolio

## Overview
Creative North Star: "The Bento Workbench". A warm paper canvas holding a grid of rounded tiles, each one a self-contained fact: who he is, what he is looking for, where he worked, what he built and how he evaluated it. Dark, lime and violet tiles carry the few things a 30-second skim must catch. Project case studies borrow the editorial mockup's serif titles and its Problem / Approach / Evals / Result structure.

Direction source: the approved bento mockup (/workspace/portfolio-mockups/bento.png) plus editorial.png for case studies. This file records the intended system before the rebuild; refresh it from code after the rebuild.

## Colors
Warm neutrals (canvas, surface, muted surface) with ink text. Lime is the primary action and focus color; violet marks the featured project; orange is reserved for one secondary tile at most; ink-dark tiles anchor the hero and "now". Placeholder text uses a dashed amber underline so unfilled values are obvious.

## Typography
Plus Jakarta Sans for UI and headings (heavy weights, tight tracking on display). JetBrains Mono for small uppercase labels, repo names and eval readouts. Instrument Serif for case-study titles only.

## Layout
Centered container up to about 1296px, 12-column bento grid with 16px gaps on desktop; single column on mobile (390px). Case studies use a left title column and a right Problem / Approach / Evals / Result column on desktop, stacked on mobile.

## Elevation & Depth
Mostly flat: 1px warm borders plus a very soft, wide shadow under tiles. No glassmorphism, no glows.

## Shapes
Tiles 28px radius, inner blocks 16px, chips and buttons fully pill-shaped.

## Components
Tiles (surface, dark, lime, violet, orange), pill buttons (lime primary, outlined secondary), skill/stack chips, eval readout panel (mono rows, label left, value right), case-study rows with mono labels, nav pill.

## Do's and Don'ts
- Do show real facts from the resume, approved GitLab bullets and READMEs; show [score]-style placeholders elsewhere.
- Do keep one accent doing one job (lime = action, violet = featured).
- Don't use cyan/purple gradients, glitch effects, emoji decoration or filler headings.
- Don't mention MakeGPT, IIT Bombay, hardware/microcontrollers, phone or address.

## Logo
- The mark is the "agent graph" (option C): three outer nodes joined to a central hub, echoing the hero's Three.js agent graph. Source files: `public/favicon.svg` and the exported PNGs.
- On light backgrounds (the cream nav canvas, browser tabs): dark ink (#17171a) rounded tile, paper (#f4f2ec) outer nodes, lime (#d8f36a) hub, muted grey (#77756d) connecting lines.
- On dark backgrounds: lime (#d8f36a) tile with ink nodes and hub, and olive (#6b7830) lines. The site nav sits on the light canvas, so it uses the light-background variant.
- In the nav the mark sits at 36 px beside the "Pranav Jain" wordmark in bold Plus Jakarta Sans.
- Icons: `favicon.svg`, `favicon-16.png`, `favicon-32.png`, `favicon.ico`, and `apple-touch-icon.png` (180 px, full-bleed ink square because iOS applies its own rounded mask).

## Motion
- One decorative motion piece: a slowly rotating 3D "agent graph" of lime (#d8f36a) nodes and connecting lines in the dark hero tile, built with Three.js and lazy-loaded after first paint as its own chunk.
- It sits behind the text on the right side of the hero, with a scrim fading it into the tile colour where the text is, so contrast stays at WCAG AA. On desktop the graph drifts gently toward the cursor (mouse only).
- Mobile and touch devices use fewer nodes (34 instead of 64) and no cursor parallax; on phones the graph sits in the empty bottom-right corner of the hero.
- `prefers-reduced-motion: reduce` renders one static frame and runs no animation loop. The loop also pauses when the tile is off-screen or the tab is hidden. Device pixel ratio is capped at 2.
- A second, very faint ink version of the same motif sits in the top-right of the lime "Let's talk" tile.
- The `/thanks` page (shown after the contact form is sent) plays one celebratory burst, built with the same Three.js dependency and lazy-loaded as its own chunk. The agent-graph motif in lime (#d8f36a) and ink appears briefly, then bursts outward into confetti-like planes and tetrahedra that spin gently, fall under gravity and fade. It lasts about 2.5 s and plays once; the renderer is then disposed. It sits behind the message with a soft scrim in the tile colour, so text contrast stays at WCAG AA.
- The burst uses fewer pieces on mobile and touch devices (40 instead of 96), caps device pixel ratio at 2, and pauses while the tab is hidden. With `prefers-reduced-motion: reduce` it draws one static mid-burst frame and runs no animation loop. No other animation is used.

## AI design tooling (optional)

This site was designed with two AI agent skills. They are not committed to the repo; install them locally if you want an AI coding tool (Codex, Cursor, Claude Code, etc.) to follow the same design rules when editing:

```bash
npx impeccable install                                        # pick your coding agent when prompted
npx skills add Leonxlnx/taste-skill --skill design-taste-frontend
```

Then run `/impeccable init` once so it reads `PRODUCT.md` and this file. The installed folders (`.agents/`, `.cursor/`, `skills-lock.json`) are git-ignored.
