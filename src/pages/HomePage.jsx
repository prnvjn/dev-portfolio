/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";
import { T, Chips } from "../components/ui";
import { SocialLinks } from "../components/Footer";
import {
  profile, gitlab, earlierRoles, education, projects, archive, howIWork, now, writing, stack,
} from "../data";

const featured = projects.find((p) => p.featured);
const steps = ["parse", "extract", "decide", "retrieve", "compose", "verify", "deliver"];

function SectionTitle({ id, label, title, aside }) {
  return (
    <div id={id} className="flex flex-col md:flex-row md:items-end justify-between gap-3 px-2 pt-20 pb-6 scroll-mt-20">
      <div>
        <p className="label">{label}</p>
        <h2 className="h2 mt-2">{title}</h2>
      </div>
      {aside && <p className="label">{aside}</p>}
    </div>
  );
}

export const HomePage = () => (
  <main id="main" className="wrap pb-6">
    {/* Opening bento: hero, focus, GitLab, featured project */}
    <div className="bento pt-6">
      <section className="tile tile-dark s8 p-10 relative overflow-hidden flex flex-col justify-between" style={{ minHeight: 440 }} aria-labelledby="hero-title">
        <p className="flex items-center gap-2 label"><span className="w-2 h-2 rounded-full bg-[#d8f36a]" aria-hidden="true" />Ex-GitLab · Backend → AI engineering</p>
        <div className="mt-10">
          <h1 id="hero-title" className="display">Hi, I&apos;m Pranav.<br />I build <span className="text-[#d8f36a]">AI agents</span> that<br />customers can rely on.</h1>
          <p className="mt-6 text-[17px] leading-[1.6] text-[#bdbab1] max-w-[600px]">Backend engineer from GitLab&apos;s Source Code team, now building LLM pipelines, agent workflows and the evals that decide when a model is allowed to act.</p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#work" className="btn btn-lime">See my work <span aria-hidden="true">↓</span></a>
          <a href={`mailto:${profile.email}`} className="btn btn-outline-light">Email me</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section className="tile tile-lime s4 p-8 flex flex-col justify-between" style={{ minHeight: 440 }} aria-labelledby="focus-title">
        <p className="label" style={{ color: "#3a4318" }}>Current focus</p>
        <div className="mt-8">
          <h2 id="focus-title" className="font-extrabold tracking-[-0.03em] leading-[1.08]" style={{ fontSize: "clamp(28px, 2.5vw, 34px)" }}>Forward Deployed &amp; AI Engineer roles</h2>
          <p className="mt-4 text-[15px] leading-[1.6] text-[#2c3312]">Taking customer problems from first call to a working, evaluated AI system in production.</p>
        </div>
        <ul className="mt-8 space-y-2 text-[14px] font-semibold">
          <li className="flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-[#17171a] text-[#d8f36a] text-[11px] flex items-center justify-center" aria-hidden="true">→</span>San Francisco</li>
          <li className="flex items-start gap-2"><span className="w-5 h-5 mt-0.5 rounded-full bg-[#17171a] text-[#d8f36a] text-[11px] flex items-center justify-center shrink-0" aria-hidden="true">→</span><span>Germany · Netherlands · Luxembourg<br /><span className="text-[12.5px] font-medium text-[#2c3312]">visa sponsorship</span></span></li>
        </ul>
      </section>

      <section className="tile s5 p-8" aria-labelledby="gitlab-title">
        <div className="flex items-center justify-between"><p className="label">Experience</p><p className="label">{gitlab.dates}</p></div>
        <div className="mt-4 flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#fc6d26] text-[var(--ink)] font-extrabold flex items-center justify-center text-[18px]" aria-hidden="true">G</div>
          <div><h2 id="gitlab-title" className="text-[22px] font-extrabold tracking-[-0.02em]">{gitlab.company}</h2><p className="text-[13.5px] text-[#55524b]">{gitlab.role}</p></div>
        </div>
        <p className="mt-5 text-[15px] leading-[1.6]">{gitlab.bullets[2]}</p>
        <dl className="mt-6 grid grid-cols-3 gap-3">
          {gitlab.stats.map((s) => (
            <div key={s.value} className="rounded-2xl bg-[#f1efe9] p-4">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-[26px] font-extrabold">{s.value}</dd>
              <dd className="text-[12px] text-[#55524b] leading-snug">{s.label}</dd>
            </div>
          ))}
        </dl>
        <a href="#experience" className="inline-block mt-5 text-[13.5px] font-semibold underline underline-offset-4">Full GitLab experience ↓</a>
      </section>

      <section className="tile tile-violet s7 p-8" aria-labelledby="featured-title">
        <div className="flex items-center justify-between"><p className="label">Featured project</p><p className="label">{featured.repo}</p></div>
        <div className="grid md:grid-cols-[1.1fr_1fr] gap-6 mt-4">
          <div>
            <h2 id="featured-title" className="font-extrabold tracking-[-0.03em] leading-[1.08]" style={{ fontSize: "clamp(26px, 2.4vw, 32px)" }}>{featured.name}</h2>
            <p className="mt-4 text-[14.5px] leading-[1.6] text-[#eceaff]">{featured.summary}</p>
            <div className="mt-5"><Chips items={featured.stack} violet /></div>
            <Link to={`/work/${featured.slug}`} className="btn btn-lime mt-6">Read the case study <span aria-hidden="true">→</span></Link>
          </div>
          <div className="eval-panel bg-[#17171a]/35 border border-white/15 self-start">
            <p className="label mb-3">Eval harness · 20 cases</p>
            <dl>
              {featured.evalTable.map(([k, v]) => (
                <div className="eval-row" key={k}><dt className="text-[#e2deff]">{k}</dt><dd><T>{v}</T></dd></div>
              ))}
            </dl>
          </div>
        </div>
        <div className="mt-6">
          <p className="label mb-2">Pipeline</p>
          <ol className="grid grid-cols-4 sm:grid-cols-7 gap-1.5 mono text-[11.5px]">
            {steps.map((s) => <li key={s} className="rounded-xl bg-white/10 border border-white/15 py-2 text-center">{s}</li>)}
          </ol>
        </div>
      </section>
    </div>

    {/* Case studies */}
    <SectionTitle id="work" label="Selected work" title="Projects, written up as case studies" aside="Problem · Approach · Evals · Result" />
    <div className="flex flex-col gap-4">
      {projects.map((p) => (
        <article key={p.slug} className="tile p-8 md:p-10 grid lg:grid-cols-12 gap-8" aria-labelledby={`cs-${p.slug}`}>
          <div className="lg:col-span-4">
            <p className="label">{p.repo}{p.featured ? " · featured" : ""}</p>
            <h3 id={`cs-${p.slug}`} className="serif mt-3 leading-[1.02]" style={{ fontSize: "clamp(34px, 3.2vw, 46px)" }}>{p.name}</h3>
            <p className="mt-4 text-[15px] leading-[1.6] text-[#55524b]">{p.tagline}</p>
            <div className="mt-5"><Chips items={p.stack} /></div>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[14px] font-semibold">
              <Link to={`/work/${p.slug}`} className="underline underline-offset-4">Full case study →</Link>
              {p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{l.label} ↗</a>)}
            </div>
            {p.note && <p className="mt-3 text-[12.5px] text-[#6b6860]">{p.note}</p>}
          </div>
          <div className="lg:col-span-8">
            <div className="case-row"><p className="label" style={{ color: "#17171a", paddingTop: 4 }}>Problem</p><p className="text-[15.5px] leading-[1.65] text-[#3d3a34]">{p.problem}</p></div>
            <div className="case-row"><p className="label" style={{ color: "#17171a", paddingTop: 4 }}>Approach</p><p className="text-[15.5px] leading-[1.65] text-[#3d3a34]">{p.approach[0]}</p></div>
            <div className="case-row"><p className="label" style={{ color: "#17171a", paddingTop: 4 }}>Evals</p><p className="text-[15.5px] leading-[1.65] text-[#3d3a34]"><T>{p.evals[p.evals.length - 1]}</T></p></div>
            <div className="case-row"><p className="label" style={{ color: "#17171a", paddingTop: 4 }}>Result</p><p className="text-[15.5px] leading-[1.65] text-[#3d3a34]"><T>{p.result}</T></p></div>
          </div>
        </article>
      ))}
      <div className="px-2 pt-2 text-[13.5px] text-[#55524b]">
        Earlier projects: {archive.map((a, i) => <span key={a.name}><a className="underline underline-offset-4" href={a.href} target="_blank" rel="noopener noreferrer">{a.name}</a>{i < archive.length - 1 ? ", " : "."}</span>)}
      </div>
    </div>

    {/* Experience */}
    <SectionTitle id="experience" label="Experience" title="GitLab, Source Code team" aside={gitlab.dates} />
    <div className="bento">
      <section className="tile s7 p-8">
        <ul className="space-y-4 text-[15.5px] leading-[1.65]">
          {gitlab.bullets.map((b) => (
            <li key={b} className="flex gap-3"><span className="mt-[9px] w-2 h-2 rounded-full bg-[#6d5dfc] shrink-0" aria-hidden="true" /><span>{b}</span></li>
          ))}
        </ul>
        <div className="mt-8 pt-6 border-t border-[#e1ded6]">
          <p className="label mb-3">AI work at GitLab</p>
          <ul className="space-y-3 text-[14.5px] leading-[1.6] text-[#3d3a34]">
            {gitlab.ai.map((b) => <li key={b}>{b}</li>)}
          </ul>
        </div>
      </section>
      <section className="tile tile-dark s5 p-8">
        <p className="label">Case study · customer-reported issues</p>
        <h3 className="serif mt-3 leading-[1.02]" style={{ fontSize: 38 }}>Forks, mirroring and permissions</h3>
        <dl className="mt-6 space-y-4 text-[14.5px] leading-[1.6]">
          <div><dt className="label">Situation</dt><dd className="mt-1 text-[#d9d6cd]">High-priority issues reported by customers in Source Code: forks, mirroring, and permissions.</dd></div>
          <div><dt className="label">What I did</dt><dd className="mt-1 text-[#d9d6cd]">Investigated and fixed them, coordinating directly with Support and Customer Success from root-cause analysis through patch rollout.</dd></div>
          <div><dt className="label">Related</dt><dd className="mt-1 text-[#d9d6cd]">{gitlab.bullets[3]}</dd></div>
        </dl>
        <div className="slot mt-6" style={{ borderColor: "#3a3a40", color: "#a7a49b", minHeight: 110 }}>[optional: link to a public GitLab issue or merge request]</div>
      </section>

      <section className="tile s12 p-8">
        <p className="label mb-5">Earlier roles &amp; education</p>
        <div className="grid md:grid-cols-3 gap-4">
          {earlierRoles.map((r) => (
            <div key={r.role} className="rounded-2xl bg-[#f1efe9] p-5">
              <p className="label">{r.dates}</p>
              <p className="mt-1 font-bold text-[15px]">{r.role}</p>
              <p className="text-[13.5px] text-[#55524b]">{r.org}</p>
              <p className="mt-2 text-[13.5px] leading-[1.55] text-[#3d3a34]">{r.detail}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 grid md:grid-cols-2 gap-4">
          {education.map((e) => (
            <div key={e.school} className="rounded-2xl border border-[#e1ded6] p-5 flex justify-between gap-4">
              <div><p className="font-bold text-[15px]">{e.degree}</p><p className="text-[13.5px] text-[#55524b]">{e.school}</p></div>
              <p className="label shrink-0">{e.date}</p>
            </div>
          ))}
        </div>
      </section>
    </div>

    {/* How I work with customers */}
    <SectionTitle id="how-i-work" label="How I work with customers" title="From a support ticket to a shipped fix" />
    <div className="bento">
      {howIWork.map((h, i) => (
        <section key={h.title} className={`tile p-7 s3 ${i === 0 ? "" : ""}`}>
          <p className="label">{String(i + 1).padStart(2, "0")}</p>
          <h3 className="h3 mt-3" style={{ fontSize: 20 }}>{h.title}</h3>
          <p className="mt-3 text-[14px] leading-[1.6] text-[#55524b]">{h.body}</p>
        </section>
      ))}
    </div>

    {/* Now + writing + stack */}
    <SectionTitle id="now" label="Now" title="What I'm working on" aside="Updated Dec 2026 [confirm]" />
    <div className="bento">
      <section className="tile tile-dark s4 p-8">
        <p className="label">Now</p>
        <ul className="mt-5 space-y-4 text-[14.5px] leading-[1.55]">
          {now.map((n) => (
            <li key={n.text} className="flex gap-3"><span className="text-[#d8f36a]" aria-hidden="true">◆</span><span>{n.text} {n.todo && <T>{n.todo}</T>}</span></li>
          ))}
        </ul>
      </section>
      <section id="writing" className="tile s4 p-8 scroll-mt-24">
        <p className="label">Writing</p>
        <ul className="mt-5 divide-y divide-[#e1ded6]">
          {writing.map((w) => (
            <li key={w.title} className="py-3 text-[14.5px] leading-[1.5]">
              <div><T>{w.title}</T></div><div className="mt-1 text-[13px]"><T>{w.href}</T></div>
            </li>
          ))}
        </ul>
      </section>
      <section className="tile s4 p-8">
        <p className="label">Stack</p>
        <dl className="mt-4 space-y-3 text-[13.5px]">
          {stack.map((s) => (
            <div key={s.group}><dt className="font-bold">{s.group}</dt><dd className="text-[#55524b]">{s.items}</dd></div>
          ))}
        </dl>
      </section>
    </div>

    {/* Contact */}
    <SectionTitle id="contact" label="Contact" title="Let's talk" />
    <div className="bento">
      <section className="tile tile-lime s7 p-8 md:p-10 flex flex-col justify-between" style={{ minHeight: 300 }}>
        <p className="label" style={{ color: "#3a4318" }}>Email</p>
        <h3 className="font-extrabold tracking-[-0.03em] leading-[1.05] mt-4" style={{ fontSize: "clamp(30px, 3.4vw, 46px)" }}>Have a customer problem worth automating?</h3>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="btn btn-dark">{profile.email}</a>
          <a href={profile.resume} className="btn btn-outline-dark" download>Download resume <span aria-hidden="true">↓</span></a>
        </div>
      </section>
      <section className="tile s5 p-8 flex flex-col">
        <p className="label">Send a message</p>
        <form name="contact" method="POST" data-netlify="true" className="mt-4 flex flex-col gap-3">
          <input type="hidden" name="form-name" value="contact" />
          <p hidden><label>Don&apos;t fill this in: <input name="bot-field" /></label></p>
          <label className="text-[13px] font-semibold" htmlFor="c-name">Name</label>
          <input id="c-name" name="name" required className="rounded-xl border border-[#e1ded6] bg-[#f1efe9] px-4 py-3 text-[14px]" />
          <label className="text-[13px] font-semibold" htmlFor="c-email">Email</label>
          <input id="c-email" name="email" type="email" required className="rounded-xl border border-[#e1ded6] bg-[#f1efe9] px-4 py-3 text-[14px]" />
          <label className="text-[13px] font-semibold" htmlFor="c-msg">Message</label>
          <textarea id="c-msg" name="message" rows="4" required className="rounded-xl border border-[#e1ded6] bg-[#f1efe9] px-4 py-3 text-[14px]" />
          <button type="submit" className="btn btn-dark self-start mt-1">Send message</button>
        </form>
        <div className="mt-6 pt-5 border-t border-[#e1ded6]"><SocialLinks /></div>
      </section>
    </div>
  </main>
);
