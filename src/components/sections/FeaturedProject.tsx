import { Link } from "react-router-dom";
import { Chips } from "../ui/Chips";
import { featuredProject, site } from "../../content";

export function FeaturedProject() {
  const featured = featuredProject;
  const labels = site.featured;
  return (
    <section className="tile tile-violet s7 p-8" aria-labelledby="featured-title">
      <div className="flex items-center justify-between"><p className="label">{labels.label}</p><p className="label">{featured.repo}</p></div>
      <div className="grid md:grid-cols-[1.1fr_1fr] gap-6 mt-4">
        <div>
          <h2 id="featured-title" className="font-extrabold tracking-[-0.03em] leading-[1.08]" style={{ fontSize: "clamp(26px, 2.4vw, 32px)" }}>{featured.name}</h2>
          <p className="mt-4 text-[14.5px] leading-[1.6] text-[#eceaff]">{featured.summary}</p>
          <div className="mt-5"><Chips items={featured.stack} violet /></div>
          <Link to={`/work/${featured.slug}`} className="btn btn-lime mt-6">{labels.cta} <span aria-hidden="true">→</span></Link>
        </div>
        {featured.evalTable && (
          <div className="eval-panel bg-[#17171a]/35 border border-white/15 self-start">
            <p className="label mb-3">{labels.evalPanelTitle}</p>
            <dl>
              {featured.evalTable.map(([k, v]) => (
                <div className="eval-row" key={k}><dt className="text-[#e2deff]">{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          </div>
        )}
      </div>
      <div className="mt-6">
        <p className="label mb-2">{labels.pipelineLabel}</p>
        <ol className="grid grid-cols-4 sm:grid-cols-7 gap-1.5 mono text-[11.5px]">
          {labels.pipeline.map((s) => <li key={s} className="rounded-xl bg-white/10 border border-white/15 py-2 text-center">{s}</li>)}
        </ol>
      </div>
    </section>
  );
}
