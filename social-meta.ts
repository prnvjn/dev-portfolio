import type { Plugin } from "vite";
import { profile } from "./src/content/profile";
import { site } from "./src/content/site";

const escapeAttr = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Fills the <!--social-meta--> placeholder in index.html with Open Graph / Twitter tags built from src/content. */
export function socialMeta(): Plugin {
  return {
    name: "social-meta",
    transformIndexHtml(html) {
      const base = profile.siteUrl.replace(/\/$/, "");
      const { title, description, image, imageAlt } = site.social;
      const xHandle = "@" + profile.x.replace(/\/$/, "").split("/").pop();
      const tags: [attr: "property" | "name", key: string, value: string][] = [
        ["property", "og:type", "website"],
        ["property", "og:url", base + "/"],
        ["property", "og:title", title],
        ["property", "og:description", description],
        ["property", "og:image", base + image],
        ["property", "og:image:width", "1200"],
        ["property", "og:image:height", "630"],
        ["property", "og:image:alt", imageAlt],
        ["name", "twitter:card", "summary_large_image"],
        ["name", "twitter:site", xHandle],
        ["name", "twitter:creator", xHandle],
        ["name", "twitter:title", title],
        ["name", "twitter:description", description],
        ["name", "twitter:image", base + image],
        ["name", "twitter:image:alt", imageAlt],
      ];
      const out = tags.map(([attr, key, value]) => '<meta ' + attr + '="' + key + '" content="' + escapeAttr(value) + '" />').join("\n    ");
      return html.replace("<!--social-meta-->", out);
    },
  };
}
