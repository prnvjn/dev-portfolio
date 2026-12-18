import { SectionTitle } from "../ui/SectionTitle";
import { howIWork, site } from "../../content";

export function HowIWork() {
  return (
    <>
      {/* How I work with customers */}
      <SectionTitle id="how-i-work" label={site.howIWork.label} title={site.howIWork.title} />
      <div className="bento">
        {howIWork.map((h, i) => (
          <section key={h.title} className="tile p-7 s3">
            <p className="label">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="h3 mt-3" style={{ fontSize: 20 }}>{h.title}</h3>
            <p className="mt-3 text-[14px] leading-[1.6] text-[#55524b]">{h.body}</p>
          </section>
        ))}
      </div>
    </>
  );
}
