"use client";

import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "gold" | "burgundy" | "navy" | "sage" | "outline";
  size?: "sm" | "md";
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  size = "sm",
  className,
}: BadgeProps) {
  const variants = {
    default: "bg-cream-200 text-navy-600",
    gold: "bg-gold-100 text-gold-700",
    burgundy: "bg-burgundy-100 text-burgundy-700",
    navy: "bg-navy-100 text-navy-700",
    sage: "bg-sage-100 text-sage-700",
    outline: "border border-cream-400 text-navy-500 bg-transparent",
  };

  const sizes = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-3 py-1 text-sm",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center font-medium rounded-full",
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </span>
  );
}


