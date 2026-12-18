import { gitlab, site } from "../../content";

export function GitLabTile() {
  const { gitlabTile } = site;
  return (
    <section className="tile s5 p-8" aria-labelledby="gitlab-title">
      <div className="flex items-center justify-between"><p className="label">{gitlabTile.label}</p><p className="label">{gitlab.dates}</p></div>
      <div className="mt-4 flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl bg-[#fc6d26] text-[var(--ink)] font-extrabold flex items-center justify-center text-[18px]" aria-hidden="true">G</div>
        <div><h2 id="gitlab-title" className="text-[22px] font-extrabold tracking-[-0.02em]">{gitlab.company}</h2><p className="text-[13.5px] text-[#55524b]">{gitlab.role}</p></div>
      </div>
      <p className="mt-5 text-[15px] leading-[1.6]">{gitlab.bullets[gitlabTile.summaryBullet]}</p>
      <dl className="mt-6 grid grid-cols-3 gap-3">
        {gitlab.stats.map((s) => (
          <div key={s.value} className="rounded-2xl bg-[#f1efe9] p-4">
            <dt className="sr-only">{s.label}</dt>
            <dd className="text-[26px] font-extrabold">{s.value}</dd>
            <dd className="text-[12px] text-[#55524b] leading-snug">{s.label}</dd>
          </div>
        ))}
      </dl>
      <a href="#experience" className="inline-block mt-5 text-[13.5px] font-semibold underline underline-offset-4">{gitlabTile.link}</a>
    </section>
  );
}
