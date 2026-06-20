import React from "react";
import * as RadixAvatar from "@radix-ui/react-avatar";

/**
 * Avatar  — thin wrapper around Radix Avatar with Tailwind sizing.
 * Props:
 *   src       : image url
 *   fallback  : 1-2 char string shown when image fails
 *   size      : "xs" | "sm" | "md" | "lg"  (default "md")
 *   className : extra tailwind classes
 */
const sizes = {
  xs: "h-6 w-6 text-[10px]",
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-14 w-14 text-base",
};

export default function Avatar({ src, fallback = "?", size = "md", className = "" }) {
  return (
    <RadixAvatar.Root
      className={`inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full bg-brand-light ${sizes[size]} ${className}`}
    >
      <RadixAvatar.Image
        src={src}
        alt={fallback}
        className="h-full w-full object-cover"
      />
      <RadixAvatar.Fallback
        delayMs={300}
        className="flex h-full w-full items-center justify-center rounded-full bg-brand text-white font-semibold uppercase"
      >
        {fallback.slice(0, 2)}
      </RadixAvatar.Fallback>
    </RadixAvatar.Root>
  );
}
