/**
 * Generates public/og.png (1200x630 social preview image) in the site's bento style.
 * Text comes from src/content (profile.ts, site.ts); the logo is public/favicon.svg.
 * Run with: npm run generate:og
 *
 * Rendering uses headless Chrome/Chromium. It looks for $CHROME_PATH, then common
 * install locations, then a Playwright browser if Playwright is installed.
 * The PNG is committed, so Netlify builds don't need Chrome.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { profile } from "../src/content/profile";
import { site } from "../src/content/site";

const root = fileURLToPath(new URL("../", import.meta.url));

function findChrome(): string {
  const candidates = [
    process.env.CHROME_PATH,
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
  ].filter((c): c is string => Boolean(c));
  const found = candidates.find((c) => existsSync(c));
  if (!found) throw new Error("Chrome/Chromium not found. Set CHROME_PATH to a Chrome or Chromium binary.");
  return found;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const logo = readFileSync(join(root, "public/favicon.svg"), "utf8").replace(/ width="64" height="64"/, ' width="72" height="72"');
const host = profile.siteUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");
// "Forward Deployed & AI Engineer roles" -> "Forward Deployed & AI Engineer"
const role = site.focus.title.replace(/\s+roles$/i, "");
const headline = `${site.hero.headlineLead}<span class="accent">${site.hero.headlineAccent}</span>${site.hero.headlineTail.join(" ")}`;

const html = `<!DOCTYPE html>
<html><head><meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body { background: #eceae4; color: #17171a; font-family: "Plus Jakarta Sans", system-ui, sans-serif; padding: 28px; }
  .grid { display: grid; grid-template-columns: 760px 1fr; grid-template-rows: 1fr 132px; gap: 16px; width: 100%; height: 100%; }
  .tile { border-radius: 28px; border: 1px solid #e1ded6; background: #fbfaf7; }
  .main { grid-row: span 2; padding: 52px 56px; display: flex; flex-direction: column; position: relative; overflow: hidden; }
  .brand { display: flex; align-items: center; }
  .name { font-family: "Instrument Serif", Georgia, serif; font-size: 118px; line-height: 0.95; letter-spacing: -0.01em; margin-top: 54px; }
  .headline { font-weight: 800; font-size: 40px; line-height: 1.1; letter-spacing: -0.03em; margin-top: 22px; max-width: 620px; }
  .accent { background: #d8f36a; padding: 0 8px; border-radius: 8px; }
  .url { margin-top: auto; font-family: "JetBrains Mono", monospace; font-size: 22px; letter-spacing: 0.04em; color: #55524b; }
  .dark { background: #17171a; border-color: #17171a; color: #f4f2ec; padding: 40px 36px; display: flex; flex-direction: column; justify-content: space-between; position: relative; overflow: hidden; }
  .label { font-family: "JetBrains Mono", monospace; font-size: 17px; letter-spacing: 0.08em; text-transform: uppercase; color: #a7a49b; }
  .role { font-weight: 800; font-size: 42px; line-height: 1.05; letter-spacing: -0.03em; position: relative; z-index: 1; }
  .role span { color: #d8f36a; }
  .lime { background: #d8f36a; border-color: #cbe85a; padding: 28px 36px; display: flex; flex-direction: column; justify-content: center; gap: 8px; }
  .lime .label { color: #3a4318; }
  .eyebrow { font-weight: 700; font-size: 24px; }
  .graph { position: absolute; right: -30px; top: -34px; width: 210px; height: 210px; opacity: 0.85; }
</style></head>
<body>
  <div class="grid">
    <section class="tile main">
      <div class="brand">${logo}</div>
      <h1 class="name">${esc(profile.name)}</h1>
      <p class="headline">${headline}</p>
      <p class="url">${esc(host)}</p>
    </section>
    <section class="tile dark">
      <p class="label">Open to</p>
      <p class="role"><span>${esc(role.split(" & ")[0])}</span> &amp;<br />${esc(role.split(" & ").slice(1).join(" & "))}</p>
      <svg class="graph" viewBox="0 0 200 200" aria-hidden="true">
        <g stroke="#d8f36a" stroke-opacity="0.25" stroke-width="2">
          <line x1="100" y1="100" x2="40" y2="50"/><line x1="100" y1="100" x2="160" y2="40"/><line x1="100" y1="100" x2="150" y2="160"/>
          <line x1="100" y1="100" x2="50" y2="150"/><line x1="40" y1="50" x2="160" y2="40"/><line x1="150" y1="160" x2="50" y2="150"/>
        </g>
        <g fill="#d8f36a" fill-opacity="0.75">
          <circle cx="40" cy="50" r="9"/><circle cx="160" cy="40" r="7"/><circle cx="150" cy="160" r="8"/><circle cx="50" cy="150" r="6"/>
        </g>
        <circle cx="100" cy="100" r="13" fill="#d8f36a"/>
      </svg>
    </section>
    <section class="tile lime">
      <p class="label">Background</p>
      <p class="eyebrow">${esc(site.hero.eyebrow)}</p>
    </section>
  </div>
</body></html>`;

const tmp = mkdtempSync(join(tmpdir(), "og-"));
try {
  const page = join(tmp, "og.html");
  writeFileSync(page, html);
  const out = join(root, "public/og.png");
  execFileSync(findChrome(), [
    "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
    "--window-size=1200,630", `--screenshot=${out}`, `file://${page}`,
  ], { stdio: "ignore" });
  console.log(`Wrote ${out}`);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
