import AgentGraph from "../ui/AgentGraph";
import { profile, site } from "../../content";

export function Hero() {
  const { hero } = site;
  return (
    <section className="tile tile-dark s8 p-10 relative overflow-hidden flex flex-col justify-between" style={{ minHeight: 440 }} aria-labelledby="hero-title">
      <AgentGraph variant="hero" />
      <p className="relative z-[1] flex items-center gap-2 label"><span className="w-2 h-2 rounded-full bg-[#d8f36a]" aria-hidden="true" />{hero.eyebrow}</p>
      <div className="relative z-[1] mt-10">
        <h1 id="hero-title" className="display">{hero.greeting}<br />{hero.headlineLead}<span className="text-[#d8f36a]">{hero.headlineAccent}</span>{hero.headlineTail[0]}<br />{hero.headlineTail[1]}</h1>
        <p className="mt-6 text-[17px] leading-[1.6] text-[#bdbab1] max-w-[600px]">{hero.intro}</p>
      </div>
      <div className="relative z-[1] mt-8 flex flex-wrap gap-3">
        <a href="#work" className="btn btn-lime">{hero.primaryCta} <span aria-hidden="true">↓</span></a>
        <a href={`mailto:${profile.email}`} className="btn btn-outline-light">{hero.emailCta}</a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">{hero.githubCta} <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}
