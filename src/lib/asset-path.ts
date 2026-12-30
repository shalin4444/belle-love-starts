// Public assets (public/*) aren't rewritten by Next's basePath the way
// next/link or next/image are, so any hardcoded "/products/foo.webp"-style
// src needs this helper to resolve correctly once deployed under GitHub
// Pages' project-page basePath (see next.config.ts).
export function assetPath(path: string) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  if (!path.startsWith("/")) return path;
  return `${base}${path}`;
}
