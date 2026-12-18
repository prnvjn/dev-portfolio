import { SectionTitle } from "../ui/SectionTitle";
import { earlierRoles, education, gitlab, site } from "../../content";

export function Experience() {
  const copy = site.experience;
  const cs = site.gitlabCaseStudy;
  return (
    <>
      {/* Experience */}
      <SectionTitle id="experience" label={copy.label} title={copy.title} aside={gitlab.dates} />
      <div className="bento">
        <section className="tile s7 p-8">
          <ul className="space-y-4 text-[15.5px] leading-[1.65]">
            {gitlab.bullets.map((b) => (
              <li key={b} className="flex gap-3"><span className="mt-[9px] w-2 h-2 rounded-full bg-[#6d5dfc] shrink-0" aria-hidden="true" /><span>{b}</span></li>
            ))}
          </ul>
          <div className="mt-8 pt-6 border-t border-[#e1ded6]">
            <p className="label mb-3">{copy.aiLabel}</p>
            <ul className="space-y-3 text-[14.5px] leading-[1.6] text-[#3d3a34]">
              {gitlab.ai.map((b) => <li key={b}>{b}</li>)}
            </ul>
          </div>
        </section>
        <section className="tile tile-dark s5 p-8">
          <p className="label">{cs.label}</p>
          <h3 className="serif mt-3 leading-[1.02]" style={{ fontSize: 38 }}>{cs.title}</h3>
          <dl className="mt-6 space-y-4 text-[14.5px] leading-[1.6]">
            {cs.rows.map((row) => (
              <div key={row.label}><dt className="label">{row.label}</dt><dd className="mt-1 text-[#d9d6cd]">{row.text}</dd></div>
            ))}
            <div><dt className="label">{cs.relatedLabel}</dt><dd className="mt-1 text-[#d9d6cd]">{gitlab.bullets[cs.relatedBullet]}</dd></div>
          </dl>
        </section>

        <section className="tile s12 p-8">
          <p className="label mb-5">{copy.earlierLabel}</p>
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
    </>
  );
}
