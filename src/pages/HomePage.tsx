import { Hero } from "../components/sections/Hero";
import { Focus } from "../components/sections/Focus";
import { GitLabTile } from "../components/sections/GitLabTile";
import { FeaturedProject } from "../components/sections/FeaturedProject";
import { Projects } from "../components/sections/Projects";
import { Experience } from "../components/sections/Experience";
import { HowIWork } from "../components/sections/HowIWork";
import { Now } from "../components/sections/Now";
import { Contact } from "../components/sections/Contact";

export function HomePage() {
  return (
    <main id="main" className="wrap pb-6">
      {/* Opening bento: hero, focus, GitLab, featured project */}
      <div className="bento pt-6">
        <Hero />
        <Focus />
        <GitLabTile />
        <FeaturedProject />
      </div>

      <Projects />
      <Experience />
      <HowIWork />
      <Now />
      <Contact />
    </main>
  );
}
