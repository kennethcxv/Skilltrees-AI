import * as React from "react";
import { cn } from "@/lib/utils";

export function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-xl border border-edge-strong bg-surface/80 px-4 text-sm text-foreground placeholder:text-muted/70",
        "focus:outline-2 focus:outline-offset-0 focus:outline-primary/60 focus:border-transparent transition-colors",
        className,
      )}
      {...props}
    />
  );
}

export function Textarea({
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "w-full rounded-xl border border-edge-strong bg-surface/80 px-4 py-3 text-sm text-foreground placeholder:text-muted/70 min-h-28",
        "focus:outline-2 focus:outline-offset-0 focus:outline-primary/60 focus:border-transparent transition-colors resize-y",
        className,
      )}
      {...props}
    />
  );
}

export function Label({
  className,
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn("mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted", className)}
      {...props}
    />
  );
}

export function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1.5 text-xs text-danger">{message}</p>;
}
