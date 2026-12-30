import type { NextConfig } from "next";

// NOTE: this app used to deploy to GitHub Pages as a static export
// (output: "export"). Now that it has real API routes (auth, cart,
// orders, admin), it needs a server runtime, so it's deployed to
// Vercel instead and no longer uses static export or a basePath.
// See .github/workflows/deploy-pages.yml.disabled for the retired
// GitHub Pages workflow.
const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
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
