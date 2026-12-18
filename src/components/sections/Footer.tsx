import { SocialLinks } from "../ui/SocialLinks";
import { profile } from "../../content";

export function Footer() {
  return (
    <footer className="wrap pb-10 pt-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-2 text-[#55524b]">
        <p className="label">© {new Date().getFullYear()} {profile.name}</p>
        <SocialLinks />
      </div>
    </footer>
  );
}
