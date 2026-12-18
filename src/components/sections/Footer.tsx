import { SocialLinks } from "../ui/SocialLinks";
import { profile, site } from "../../content";

function AiLinks() {
  const { aiPrefix, links } = site.footer;
  return (
    <p className="label flex flex-wrap items-center gap-x-2 gap-y-1 normal-case tracking-[.04em]">
      <span>{aiPrefix}</span>
      {links.map((l, i) => (
        <span key={l.href} className="flex items-center gap-x-2">
          {i > 0 && <span aria-hidden="true">·</span>}
          <a href={l.href} className="underline underline-offset-4 decoration-[#c9c4b8] hover:text-[#17171a]">{l.label}</a>
        </span>
      ))}
    </p>
  );
}

export function Footer() {
  return (
    <footer className="wrap pb-10 pt-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-2 text-[#55524b]">
        <p className="label">© {new Date().getFullYear()} {profile.name}</p>
        <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-6">
          <SocialLinks />
          <AiLinks />
        </div>
      </div>
    </footer>
  );
}
