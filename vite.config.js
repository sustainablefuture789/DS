import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// NOTE: set `base` to "/<your-repo-name>/" for GitHub Pages project sites.
// e.g. if your repo is github.com/acme/metal-recovery, use base: "/metal-recovery/".
// For a user/org site (username.github.io) or custom domain, use base: "/".
export default defineConfig({
  plugins: [react()],
  base: "./",
});
