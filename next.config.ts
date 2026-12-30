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
  // Exposed to client code so hardcoded <img src="/products/..."> references
  // (public/ files aren't rewritten by basePath the way next/image or next/link are)
  // can be prefixed correctly at render time — see src/lib/asset-path.ts.
  env: {
    NEXT_PUBLIC_BASE_PATH: isGithubPagesBuild ? `/${repoName}` : "",
  },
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
