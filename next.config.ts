import type { NextConfig } from "next";

// When building for GitHub Pages the site is served from
// https://<user>.github.io/<repo>/, so it needs a base path.
// The deploy workflow sets GITHUB_PAGES=true and PAGES_BASE_PATH=/<repo>.
const basePath =
  process.env.GITHUB_PAGES === "true" ? process.env.PAGES_BASE_PATH ?? "" : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
