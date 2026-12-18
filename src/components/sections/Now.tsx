import { SectionTitle } from "../ui/SectionTitle";
import { now, site, stack, writing } from "../../content";

export function Now() {
  const copy = site.now;
  const span = writing.length ? "s4" : "s6";
  return (
    <>
      {/* Now + writing + stack */}
      <SectionTitle id="now" label={copy.label} title={copy.title} aside={now.updated} />
      <div className="bento">
        <section className={`tile tile-dark p-8 ${span}`}>
          <p className="label">{copy.nowLabel}</p>
          <ul className="mt-5 space-y-4 text-[14.5px] leading-[1.55]">
            {now.items.map((n) => (
              <li key={n.text} className="flex gap-3"><span className="text-[#d8f36a]" aria-hidden="true">◆</span><span>{n.text}</span></li>
            ))}
          </ul>
        </section>
        <Writing />
        <section className={`tile p-8 ${span}`}>
          <p className="label">{copy.stackLabel}</p>
          <dl className="mt-4 space-y-3 text-[13.5px]">
            {stack.map((s) => (
              <div key={s.group}><dt className="font-bold">{s.group}</dt><dd className="text-[#55524b]">{s.items}</dd></div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}

/** Hidden while src/content/writing.ts has no entries. */
export function Writing() {
  if (writing.length === 0) return null;
  return (
    <section id="writing" className="tile s4 p-8 scroll-mt-24">
      <p className="label">{site.now.writingLabel}</p>
      <ul className="mt-5 divide-y divide-[#e1ded6]">
        {writing.map((w) => (
          <li key={w.title} className="py-3 text-[14.5px] leading-[1.5]">
            <div>{w.title}</div><div className="mt-1 text-[13px]"><a href={w.href} className="underline underline-offset-4">{w.href}</a></div>
          </li>
        ))}
      </ul>
    </section>
  );
}
