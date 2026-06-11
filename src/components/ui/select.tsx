"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Segmented option picker — friendlier than a dropdown for the small,
 * fixed option sets in the create-path flow (level, style, time).
 */
export function SegmentPicker<T extends string | number>({
  options,
  value,
  onChange,
  className,
}: {
  options: { value: T; label: string; hint?: string }[];
  value: T;
  onChange: (v: T) => void;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={String(opt.value)}
            type="button"
            onClick={() => onChange(opt.value)}
            className={cn(
              "rounded-xl border px-3.5 py-2 text-sm font-medium transition-all cursor-pointer",
              active
                ? "border-primary/60 bg-primary/12 text-primary shadow-[0_0_18px_-6px_rgba(45,230,141,0.6)]"
                : "border-edge text-muted hover:border-edge-strong hover:text-foreground",
            )}
            aria-pressed={active}
          >
            <span>{opt.label}</span>
            {opt.hint && (
              <span className={cn("ml-1.5 text-[11px]", active ? "text-primary/70" : "text-muted/60")}>
                {opt.hint}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
