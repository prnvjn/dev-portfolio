import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { existsSync } from "node:fs";

// Resume download buttons render only when public/resume.pdf is present (checked at build time).
export default defineConfig({
  plugins: [react()],
  define: {
    __HAS_RESUME__: JSON.stringify(existsSync(new URL("./public/resume.pdf", import.meta.url))),
  },
});
