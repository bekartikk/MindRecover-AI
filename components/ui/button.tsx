"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap !rounded-lg font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.99]",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-r from-cyan-300 via-sky-300 to-mint-300 px-5 py-3 text-slate-950 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-400/30 hover:brightness-105",
        secondary:
          "border border-slate-200 bg-white px-5 py-3 text-slate-900 backdrop-blur-xl hover:bg-slate-100 dark:border-white/12 dark:bg-white/8 dark:text-white dark:hover:bg-white/14",
        ghost:
          "px-4 py-2 text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/8 dark:hover:text-white",
        light:
          "border border-slate-200 bg-white px-5 py-3 text-slate-900 shadow-soft hover:bg-slate-50",
        danger:
          "bg-gradient-to-r from-rose-400 to-red-400 px-5 py-3 text-white shadow-lg shadow-rose-500/20 hover:brightness-105"
      },
      size: {
        default: "text-sm",
        sm: "h-10 px-3 text-xs",
        lg: "h-12 px-6 text-base",
        xl: "h-14 px-7 text-base"
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "default"
    }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  )
);

Button.displayName = "Button";
