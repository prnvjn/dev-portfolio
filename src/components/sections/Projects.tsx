import { Link } from "react-router-dom";
import { Chips } from "../ui/Chips";
import { SectionTitle } from "../ui/SectionTitle";
import { archive, projects, site } from "../../content";

export function Projects() {
  const copy = site.projects;
  return (
    <>
      {/* Case studies */}
      <SectionTitle id="work" label={copy.label} title={copy.title} aside={copy.aside} />
      <div className="flex flex-col gap-4">
        {projects.map((p) => (
          <article key={p.slug} className="tile p-8 md:p-10 grid lg:grid-cols-12 gap-8" aria-labelledby={`cs-${p.slug}`}>
            <div className="lg:col-span-4">
              <p className="label">{p.repo}{p.featured ? " · featured" : ""}</p>
              <h3 id={`cs-${p.slug}`} className="serif mt-3 leading-[1.02]" style={{ fontSize: "clamp(34px, 3.2vw, 46px)" }}>{p.name}</h3>
              <p className="mt-4 text-[15px] leading-[1.6] text-[#55524b]">{p.tagline}</p>
              <div className="mt-5"><Chips items={p.stack} /></div>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[14px] font-semibold">
                <Link to={`/work/${p.slug}`} className="underline underline-offset-4">{copy.caseStudy}</Link>
                {p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{l.label} ↗</a>)}
              </div>
              {p.note && <p className="mt-3 text-[12.5px] text-[#6b6860]">{p.note}</p>}
            </div>
            <div className="lg:col-span-8">
              <div className="case-row"><p className="label" style={{ color: "#17171a", paddingTop: 4 }}>{copy.rows.problem}</p><p className="text-[15.5px] leading-[1.65] text-[#3d3a34]">{p.problem}</p></div>
              <div className="case-row"><p className="label" style={{ color: "#17171a", paddingTop: 4 }}>{copy.rows.approach}</p><p className="text-[15.5px] leading-[1.65] text-[#3d3a34]">{p.approach[0]}</p></div>
              {p.evals.length > 0 && <div className="case-row"><p className="label" style={{ color: "#17171a", paddingTop: 4 }}>{copy.rows.evals}</p><p className="text-[15.5px] leading-[1.65] text-[#3d3a34]">{p.evals[p.evals.length - 1]}</p></div>}
            </div>
          </article>
        ))}
        <div className="px-2 pt-2 text-[13.5px] text-[#55524b]">
          {copy.earlier} {archive.map((a, i) => <span key={a.name}><a className="underline underline-offset-4" href={a.href} target="_blank" rel="noopener noreferrer">{a.name}</a>{i < archive.length - 1 ? ", " : "."}</span>)}
        </div>
      </div>
    </>
  );
}
