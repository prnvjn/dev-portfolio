import { useState } from "react";
import { Link } from "react-router-dom";
import { profile, writing } from "../data";

const links = [
  ["Work", "/#work"],
  ["Experience", "/#experience"],
  ["Now", "/#now"],
  ...(writing.length ? [["Writing", "/#writing"]] : []),
  ["Contact", "/#contact"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="wrap pt-6">
      <a href="#main" className="skip">Skip to content</a>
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
          {__HAS_RESUME__ && <a href={profile.resume} className="btn btn-lime btn-desktop-only" download>Download resume <span aria-hidden="true">↓</span></a>}
          <button
            type="button"
            className="lg:hidden btn btn-outline-dark"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" className="lg:hidden tile mt-3 p-3 flex flex-col">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="px-3 py-3 font-medium rounded-xl hover:bg-[#f1efe9]" onClick={() => setOpen(false)}>{label}</a>
          ))}
          {__HAS_RESUME__ && <a href={profile.resume} className="btn btn-lime mt-2 justify-center sm:hidden" download>Download resume ↓</a>}
        </div>
      )}
    </header>
  );
}
