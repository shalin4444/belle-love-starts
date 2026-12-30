"use client";

import { Heart } from "lucide-react";
import { useLoves } from "@/lib/loves";
import { cn } from "@/lib/cn";

export function LoveButton({ id, name, className }: { id: string; name: string; className?: string }) {
  const { ids, toggle } = useLoves();
  const loved = ids.includes(id);

  return (
    <button
      type="button"
      onClick={() => toggle(id)}
      aria-pressed={loved}
      aria-label={loved ? `Remove ${name} from Loves` : `Add ${name} to Loves`}
      className={cn("flex items-center justify-center rounded-full", className, loved && "opacity-100!")}
    >
      <Heart className={cn("h-4 w-4", loved && "fill-rose text-rose")} />
    </button>
  );
}
