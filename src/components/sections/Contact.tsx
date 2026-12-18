import AgentGraph from "../ui/AgentGraph";
import { SectionTitle } from "../ui/SectionTitle";
import { SocialLinks } from "../ui/SocialLinks";
import { profile, site } from "../../content";
import { HAS_RESUME } from "../../lib/resume";

export function Contact() {
  const copy = site.contact;
  return (
    <>
      {/* Contact */}
      <SectionTitle id="contact" label={copy.heading.label} title={copy.heading.title} />
      <div className="bento">
        <section className="tile tile-lime s7 p-8 md:p-10 relative overflow-hidden flex flex-col justify-between" style={{ minHeight: 300 }}>
          <AgentGraph variant="contact" />
          <p className="relative z-[1] label" style={{ color: "#3a4318" }}>{copy.label}</p>
          <h3 className="font-extrabold tracking-[-0.03em] leading-[1.05] mt-4 relative z-[1]" style={{ fontSize: "clamp(30px, 3.4vw, 46px)" }}>{copy.title}</h3>
          <div className="relative z-[1] mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="btn btn-dark">{profile.email}</a>
            {HAS_RESUME && <a href={profile.resume} className="btn btn-outline-dark" download>{site.nav.resume} <span aria-hidden="true">↓</span></a>}
          </div>
        </section>
        <section className="tile s5 p-8 flex flex-col">
          <p className="label">{copy.formLabel}</p>
          <form name="contact" method="POST" action="/thanks" data-netlify="true" className="mt-4 flex flex-col gap-3">
            <input type="hidden" name="form-name" value="contact" />
            <p hidden><label>Don&apos;t fill this in: <input name="bot-field" /></label></p>
            <label className="text-[13px] font-semibold" htmlFor="c-name">Name</label>
            <input id="c-name" name="name" required className="rounded-xl border border-[#e1ded6] bg-[#f1efe9] px-4 py-3 text-[14px]" />
            <label className="text-[13px] font-semibold" htmlFor="c-email">Email</label>
            <input id="c-email" name="email" type="email" required className="rounded-xl border border-[#e1ded6] bg-[#f1efe9] px-4 py-3 text-[14px]" />
            <label className="text-[13px] font-semibold" htmlFor="c-msg">Message</label>
            <textarea id="c-msg" name="message" rows={4} required className="rounded-xl border border-[#e1ded6] bg-[#f1efe9] px-4 py-3 text-[14px]" />
            <button type="submit" className="btn btn-dark self-start mt-1">Send message</button>
          </form>
          <div className="mt-6 pt-5 border-t border-[#e1ded6]"><SocialLinks /></div>
        </section>
      </div>
    </>
  );
}
