/* eslint-disable react/prop-types */
import { profile } from "../data";

export function SocialLinks({ dark = false }) {
  const cls = dark ? "hover:text-[#d8f36a]" : "hover:underline";
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] font-semibold">
      <li><a className={cls} href={`mailto:${profile.email}`}>{profile.email}</a></li>
      <li><a className={cls} href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a></li>
      <li><a className={cls} href={profile.instructables} target="_blank" rel="noopener noreferrer">Instructables <span aria-hidden="true">↗</span></a></li>
      <li><a className={cls} href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a></li>
    </ul>
  );
}

export const Footer = () => (
  <footer className="wrap pb-10 pt-4">
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-2 text-[#55524b]">
      <p className="label">© {new Date().getFullYear()} {profile.name}</p>
      <SocialLinks />
    </div>
  </footer>
);
