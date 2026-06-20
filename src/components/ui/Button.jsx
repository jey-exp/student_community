import React from "react";
import { Slot } from "@radix-ui/react-slot";

/**
 * Button — polymorphic button with brand variants.
 * Props:
 *   variant   : "brand" | "outline" | "ghost" | "danger"
 *   size      : "sm" | "md" | "lg"
 *   asChild   : boolean — renders child element instead of <button>
 *   className : extra tailwind classes
 */

const base =
  "inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 disabled:opacity-50 disabled:pointer-events-none select-none";

const variants = {
  brand:   "bg-brand text-white hover:bg-brand-dark active:bg-brand-darker shadow-green",
  outline: "border border-brand text-brand hover:bg-brand-lighter bg-transparent",
  ghost:   "text-text-secondary hover:bg-surface-subtle bg-transparent",
  danger:  "bg-red-500 text-white hover:bg-red-600",
};

const sizes = {
  sm: "text-xs px-3 py-1.5",
  md: "text-sm px-5 py-2.5",
  lg: "text-base px-7 py-3",
};

export default function Button({
  variant = "brand",
  size = "md",
  asChild = false,
  className = "",
  children,
  ...props
}) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </Comp>
  );
}
