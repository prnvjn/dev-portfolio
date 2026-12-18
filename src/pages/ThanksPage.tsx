import { useEffect } from "react";
import { Link } from "react-router-dom";
import ThanksBurst from "../components/ui/ThanksBurst";
import { projects, site } from "../content";

export function ThanksPage() {
  const copy = site.thanks;
  const picks = [projects.find((p) => p.featured), ...projects.filter((p) => !p.featured)]
    .filter((p): p is (typeof projects)[number] => Boolean(p))
    .slice(0, 3);

  useEffect(() => {
    const previous = document.title;
    document.title = `${copy.title} · ${previous.split(" · ")[0]}`;
    return () => { document.title = previous; };
  }, [copy.title]);

  return (
    <main id="main" className="wrap pt-6 pb-6">
      <div className="bento">
        <section className="tile s12 thanks-tile relative overflow-hidden flex flex-col items-center justify-center text-center px-6 py-20 md:py-28" aria-labelledby="thanks-title">
          <ThanksBurst />
          <div className="thanks-scrim" aria-hidden="true" />
          <div className="relative z-[1] flex flex-col items-center">
            <p className="label">{copy.label}</p>
            <h1 id="thanks-title" className="serif mt-4 leading-[1.0]" style={{ fontSize: "clamp(48px, 7vw, 96px)" }}>{copy.title}</h1>
            <p className="mt-5 text-[18px] leading-[1.6] text-[#3d3a34] max-w-[46ch]">{copy.body}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/" className="btn btn-dark">{copy.home}</Link>
              <a href="/#work" className="btn btn-outline-dark">{copy.work}</a>
            </div>
          </div>
        </section>
        {picks.map((p) => (
          <Link key={p.slug} to={`/work/${p.slug}`} className="tile s4 p-6 md:p-7 flex flex-col gap-3 hover:border-[#c9c4b8] transition-colors">
            <p className="label">{copy.caseStudyLabel}</p>
            <h2 className="font-extrabold tracking-[-0.02em] text-[22px] leading-[1.15]">{p.name}</h2>
            <p className="text-[14.5px] leading-[1.6] text-[#55524b]">{p.tagline}</p>
            <span className="mt-auto pt-2 text-[14px] font-semibold">{copy.caseStudyCta} <span aria-hidden="true">→</span></span>
          </Link>
        ))}
      </div>
    </main>
  );
}
