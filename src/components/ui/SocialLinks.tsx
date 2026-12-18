import { profile } from "../../content";

interface SocialLinksProps {
  dark?: boolean;
}

export function SocialLinks({ dark = false }: SocialLinksProps) {
  const cls = dark ? "hover:text-[#d8f36a]" : "hover:underline";
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] font-semibold">
      <li><a className={cls} href={`mailto:${profile.email}`}>{profile.email}</a></li>
      <li><a className={cls} href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a></li>
      <li><a className={cls} href={profile.instructables} target="_blank" rel="noopener noreferrer">Instructables <span aria-hidden="true">↗</span></a></li>
      <li><a className={cls} href={profile.x} target="_blank" rel="noopener noreferrer">X <span aria-hidden="true">↗</span></a></li>
      <li><a className={cls} href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a></li>
    </ul>
  );
}
