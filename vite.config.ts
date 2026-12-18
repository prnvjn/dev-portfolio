import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { existsSync } from "node:fs";
import { socialMeta } from "./social-meta";

// Resume download buttons render only when public/resume.pdf is present (checked at build time).
export default defineConfig({
  plugins: [react(), socialMeta()],
  define: {
    __HAS_RESUME__: JSON.stringify(existsSync(new URL("./public/resume.pdf", import.meta.url))),
  },
});
