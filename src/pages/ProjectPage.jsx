import { Link, useParams } from "react-router-dom";
import { T, Chips } from "../components/ui";
import { projects } from "../data";

export const ProjectPage = () => {
  const { slug } = useParams();
  const p = projects.find((x) => x.slug === slug);
  if (!p) {
    return (
      <main id="main" className="wrap py-24">
        <div className="tile p-10">
          <h1 className="h2">Project not found</h1>
          <Link to="/#work" className="btn btn-dark mt-6">Back to projects</Link>
        </div>
      </main>
    );
  }
  const idx = projects.indexOf(p);
  const next = projects[(idx + 1) % projects.length];
  return (
    <main id="main" className="wrap pt-6 pb-6">
      <Link to="/#work" className="inline-block px-2 text-[14px] font-semibold underline underline-offset-4">← All projects</Link>
      <article className="tile mt-4 p-8 md:p-12">
        <p className="label">{p.repo} · case study</p>
        <h1 className="serif mt-3 leading-[1.0]" style={{ fontSize: "clamp(42px, 5.4vw, 76px)" }}>{p.name}</h1>
        <p className="mt-5 text-[18px] leading-[1.6] text-[#3d3a34] max-w-[760px]">{p.summary}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Chips items={p.stack} />
          {p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="text-[14px] font-semibold underline underline-offset-4">{l.label} ↗</a>)}
        </div>
        {p.note && <p className="mt-3 text-[12.5px] text-[#6b6860]">{p.note}</p>}

        <div className="mt-10 grid md:grid-cols-2 gap-4">
          <div className="slot" style={{ minHeight: 260 }}>[demo GIF or short screen recording of {p.name}]</div>
          <div className="slot" style={{ minHeight: 260 }}>[architecture diagram]</div>
        </div>

        <div className="mt-12 max-w-[900px]">
          <div className="case-row"><p className="label" style={{ color: "#17171a", paddingTop: 4 }}>Problem</p><p className="text-[16px] leading-[1.7] text-[#3d3a34]">{p.problem}</p></div>
          <div className="case-row"><p className="label" style={{ color: "#17171a", paddingTop: 4 }}>Approach</p><ul className="space-y-3 text-[16px] leading-[1.7] text-[#3d3a34]">{p.approach.map((a) => <li key={a}>{a}</li>)}</ul></div>
          <div className="case-row"><p className="label" style={{ color: "#17171a", paddingTop: 4 }}>Evals</p>
            <div>
              <ul className="space-y-3 text-[16px] leading-[1.7] text-[#3d3a34]">{p.evals.map((a) => <li key={a}><T>{a}</T></li>)}</ul>
              {p.evalTable && (
                <dl className="eval-panel mt-5 bg-[#f1efe9] border border-[#e1ded6] max-w-[520px]">
                  {p.evalTable.map(([k, v]) => <div className="eval-row" key={k}><dt className="text-[#55524b]">{k}</dt><dd><T>{v}</T></dd></div>)}
                </dl>
              )}
            </div>
          </div>
          <div className="case-row"><p className="label" style={{ color: "#17171a", paddingTop: 4 }}>Result</p><p className="text-[16px] leading-[1.7] text-[#3d3a34]"><T>{p.result}</T></p></div>
        </div>
      </article>
      <div className="mt-4 flex justify-end px-2">
        <Link to={`/work/${next.slug}`} className="btn btn-dark">Next: {next.name} →</Link>
      </div>
    </main>
  );
};
