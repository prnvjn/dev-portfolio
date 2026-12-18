import { site } from "../../content";

export function Focus() {
  const { focus } = site;
  return (
    <section className="tile tile-lime s4 p-8 flex flex-col justify-between" style={{ minHeight: 440 }} aria-labelledby="focus-title">
      <p className="label" style={{ color: "#3a4318" }}>{focus.label}</p>
      <div className="mt-8">
        <h2 id="focus-title" className="font-extrabold tracking-[-0.03em] leading-[1.08]" style={{ fontSize: "clamp(28px, 2.5vw, 34px)" }}>{focus.title}</h2>
        <p className="mt-4 text-[15px] leading-[1.6] text-[#2c3312]">{focus.body}</p>
      </div>
      <ul className="mt-8 space-y-2 text-[14px] font-semibold">
        {focus.locations.map((loc) =>
          loc.note ? (
            <li key={loc.text} className="flex items-start gap-2"><span className="w-5 h-5 mt-0.5 rounded-full bg-[#17171a] text-[#d8f36a] text-[11px] flex items-center justify-center shrink-0" aria-hidden="true">→</span><span>{loc.text}<br /><span className="text-[12.5px] font-medium text-[#2c3312]">{loc.note}</span></span></li>
          ) : (
            <li key={loc.text} className="flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-[#17171a] text-[#d8f36a] text-[11px] flex items-center justify-center" aria-hidden="true">→</span>{loc.text}</li>
          )
        )}
      </ul>
    </section>
  );
}
