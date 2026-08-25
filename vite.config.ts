import vinext from "vinext";
import { defineConfig } from "vite";

const githubPages = process.env.GITHUB_PAGES === "true";

export default defineConfig({
  base: githubPages ? "/etienne-mary-portfolio-source/" : "/",
  server: {
    host: "0.0.0.0",
    allowedHosts: ["terminal.local"],
  },
  plugins: [vinext()],
});
