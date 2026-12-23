import type { NextConfig } from "next";

const githubPages = process.env.GITHUB_PAGES === "true";
const repository = "etienne-mary-portfolio-source";
const siteBasePath = githubPages ? `/${repository}` : "";

const nextConfig: NextConfig = {
  output: "export",
  distDir: "dist/client",
  basePath: siteBasePath,
  experimental: { cpus: 2 },
  trailingSlash: true,
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: siteBasePath,
    NEXT_PUBLIC_SITE_URL: githubPages
      ? `https://tienomary.github.io/${repository}`
      : "https://etiennemary.fr",
  },
};

export default nextConfig;
