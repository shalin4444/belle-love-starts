import { ProductMotif } from "@/lib/types";

const MOTIF_PATH: Record<ProductMotif, string> = {
  // Simple, elegant abstract container silhouettes — placeholder art
  // until real product photography is wired in.
  bottle: "M42 20h16v10l6 8v46a6 6 0 0 1-6 6H42a6 6 0 0 1-6-6V38l6-8V20Z",
  jar: "M30 42a6 6 0 0 1 6-6h28a6 6 0 0 1 6 6v36a10 10 0 0 1-10 10H40a10 10 0 0 1-10-10V42Z M40 36V26h20v10",
  lipstick: "M44 30h12l4 44a10 10 0 0 1-20 0l4-44Z M40 30v-8a8 8 0 0 1 8-8h0a8 8 0 0 1 8 8v8",
  compact: "M24 40a8 8 0 0 1 8-8h36a8 8 0 0 1 8 8v30a8 8 0 0 1-8 8H32a8 8 0 0 1-8-8V40Z",
  dropper: "M50 18c10 14 16 24 16 34a16 16 0 1 1-32 0c0-10 6-20 16-34Z",
  spray: "M40 22h20v8h6a4 4 0 0 1 4 4v46a6 6 0 0 1-6 6H36a6 6 0 0 1-6-6V34a4 4 0 0 1 4-4h6v-8Z",
  capsule:
    "M30 50a14 14 0 0 1 14-14h12a14 14 0 0 1 14 14v20a14 14 0 0 1-14 14H44a14 14 0 0 1-14-14V50Z M30 60h28",
};

export function ProductArt({
  motif,
  palette,
  className,
}: {
  motif: ProductMotif;
  palette: [string, string];
  className?: string;
}) {
  const gradientId = `grad-${motif}-${palette[0].replace("#", "")}`;
  return (
    <div className={className}>
      <svg viewBox="0 0 100 120" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={palette[0]} stopOpacity="0.18" />
            <stop offset="100%" stopColor={palette[1]} stopOpacity="0.32" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="100" height="120" rx="18" fill={`url(#${gradientId})`} />
        <path
          d={MOTIF_PATH[motif]}
          fill="none"
          stroke={palette[0]}
          strokeWidth="2.25"
          strokeLinejoin="round"
          strokeLinecap="round"
          opacity="0.85"
        />
      </svg>
    </div>
  );
}
