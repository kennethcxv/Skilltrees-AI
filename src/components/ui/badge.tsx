import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide",
  {
    variants: {
      variant: {
        default: "bg-foreground/8 text-muted border border-edge",
        green: "bg-primary/12 text-primary border border-primary/25",
        blue: "bg-secondary/12 text-secondary border border-secondary/25",
        gold: "bg-gold/12 text-gold border border-gold/25",
        danger: "bg-danger/12 text-danger border border-danger/25",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export function Badge({
  className,
  variant,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
