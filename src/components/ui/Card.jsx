import React from "react";

/**
 * Card — white rounded card with consistent shadow/border.
 * Used as a generic wrapper throughout the app.
 */
export default function Card({ children, className = "", ...props }) {
  return (
    <div
      className={`bg-white rounded-2xl border border-border shadow-card ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
