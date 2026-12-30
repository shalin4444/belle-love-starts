import { STORE } from "@/lib/store";
import { cn } from "@/lib/cn";

export function SocialIcons({ className }: { className?: string }) {
  return (
    <div className={cn("flex gap-3", className)}>
      <a href={STORE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:opacity-70">
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
        </svg>
      </a>
      <a href={STORE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:opacity-70">
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
          <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.600c0-.9.3-1.500 1.600-1.500h1.5V4.400c-.7-.100-1.500-.200-2.200-.200-2.200 0-3.700 1.300-3.700 3.800v2.500H8.2v3h2.5V21z" />
        </svg>
      </a>
    </div>
  );
}
