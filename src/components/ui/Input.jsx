import React from "react";

/**
 * Input — styled text input with brand focus ring.
 * Supports an optional leading icon.
 */
export default function Input({ icon, className = "", ...props }) {
  if (icon) {
    return (
      <div className="relative flex items-center w-full">
        <span className="absolute left-3 text-text-muted pointer-events-none">
          {icon}
        </span>
        <input
          className={`w-full rounded-2xl border border-border bg-white pl-10 pr-4 py-2.5 text-sm placeholder:text-text-muted outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all ${className}`}
          {...props}
        />
      </div>
    );
  }
  return (
    <input
      className={`w-full rounded-2xl border border-border bg-white px-4 py-2.5 text-sm placeholder:text-text-muted outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all ${className}`}
      {...props}
    />
  );
}
