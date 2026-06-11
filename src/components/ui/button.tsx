import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-[#06281a] shadow-[0_4px_24px_-6px_rgba(45,230,141,0.5)] hover:brightness-110",
        secondary:
          "bg-secondary/15 text-secondary border border-secondary/30 hover:bg-secondary/25",
        outline:
          "border border-edge-strong text-foreground hover:bg-foreground/5",
        ghost: "text-muted hover:text-foreground hover:bg-foreground/5",
        danger:
          "bg-danger/15 text-danger border border-danger/30 hover:bg-danger/25",
        gold: "bg-gold text-[#3a2c00] hover:brightness-105",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-4 text-sm",
        lg: "h-12 px-6 text-base",
        xl: "h-14 px-8 text-base rounded-2xl",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button className={cn(buttonVariants({ variant, size }), className)} {...props} />
  );
}

export { buttonVariants };
