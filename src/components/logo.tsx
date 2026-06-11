import { cn } from "@/lib/utils";

export function Logo({ className, compact }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2 select-none", className)}>
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden>
        <circle cx="13" cy="4.5" r="3" fill="var(--primary)" />
        <circle cx="5" cy="14" r="2.6" fill="var(--secondary)" />
        <circle cx="21" cy="14" r="2.6" fill="var(--secondary)" opacity="0.8" />
        <circle cx="13" cy="22" r="2.4" fill="var(--primary)" opacity="0.6" />
        <path
          d="M13 7.5 L6.5 11.8 M13 7.5 L19.5 11.8 M6.5 16.5 L11.5 20.2 M19.5 16.5 L14.5 20.2"
          stroke="rgba(231,236,245,0.35)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
      {!compact && (
        <span className="text-lg font-bold tracking-tight">
          Skilltree<span className="text-primary"> AI</span>
        </span>
      )}
    </span>
  );
}
