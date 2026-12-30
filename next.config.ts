import type { NextConfig } from "next";

const repoName = "belle-love-starts";
// GitHub Pages serves project pages from /<repo-name>/, so the static
// export needs its base path and asset prefix set to match in CI.
const isGithubPagesBuild = process.env.GITHUB_PAGES_BUILD === "true";

const nextConfig: NextConfig = {
  /* config options here */
  output: "export",
  images: {
    unoptimized: true,
  },
  basePath: isGithubPagesBuild ? `/${repoName}` : undefined,
  assetPrefix: isGithubPagesBuild ? `/${repoName}/` : undefined,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
