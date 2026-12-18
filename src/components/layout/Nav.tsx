import { useState } from "react";
import { Link } from "react-router-dom";
import { profile, site, writing } from "../../content";
import { HAS_RESUME } from "../../lib/resume";

type NavLink = [label: string, href: string];

export function Nav() {
  const [open, setOpen] = useState(false);
  const t = site.nav;
  const links: NavLink[] = [
    [t.work, "/#work"],
    [t.experience, "/#experience"],
    [t.now, "/#now"],
    ...(writing.length ? [[t.writing, "/#writing"] as NavLink] : []),
    [t.contact, "/#contact"],
  ];
  return (
    <header className="wrap pt-6">
      <a href="#main" className="skip">{t.skip}</a>
      <nav className="flex items-center justify-between gap-4 px-1" aria-label="Main">
        <Link to="/" className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-full bg-[#17171a] text-[#d8f36a] font-bold text-[13px] flex items-center justify-center" aria-hidden="true">PJ</span>
          <span className="font-bold text-[16px]">{profile.name}</span>
        </Link>
        <div className="nav-pill hidden lg:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          {HAS_RESUME && <a href={profile.resume} className="btn btn-lime btn-desktop-only" download>{t.resume} <span aria-hidden="true">↓</span></a>}
          <button
            type="button"
            className="lg:hidden btn btn-outline-dark"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? t.close : t.menu}
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" className="lg:hidden tile mt-3 p-3 flex flex-col">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="px-3 py-3 font-medium rounded-xl hover:bg-[#f1efe9]" onClick={() => setOpen(false)}>{label}</a>
          ))}
          {HAS_RESUME && <a href={profile.resume} className="btn btn-lime mt-2 justify-center sm:hidden" download>{t.resume} ↓</a>}
        </div>
      )}
    </header>
  );
}
