/**
 * IllustrationLogin
 * Matches the "3D security badge / phone with shield & user" graphic
 * from Screenshot 2026-06-20 11-50-29.
 * Pure SVG — no external assets needed.
 */
import React from "react";

export default function IllustrationLogin({ className = "" }) {
  return (
    <svg
      viewBox="0 0 260 340"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* ── Phone body ─────────────────────────────── */}
      <rect x="40" y="20" width="150" height="260" rx="22" ry="22"
        fill="#1a1a2e" stroke="#2d2d4e" strokeWidth="2" />
      {/* screen */}
      <rect x="52" y="38" width="126" height="224" rx="12" ry="12"
        fill="#f0f0f0" />
      {/* notch */}
      <rect x="95" y="34" width="40" height="8" rx="4" fill="#2d2d4e" />

      {/* ── Shield ─────────────────────────────────── */}
      <path
        d="M130 68 L165 82 L165 118 Q165 140 130 154 Q95 140 95 118 L95 82 Z"
        fill="#4A90E2"
      />
      <path
        d="M130 73 L160 85 L160 117 Q160 136 130 148 Q100 136 100 117 L100 85 Z"
        fill="#5BA3F5"
      />
      {/* shield shine */}
      <ellipse cx="116" cy="93" rx="6" ry="10" fill="white" opacity="0.25" transform="rotate(-20 116 93)" />

      {/* ── User silhouette inside shield ──────────── */}
      {/* head */}
      <circle cx="130" cy="102" r="12" fill="#F5A623" />
      {/* body */}
      <path d="M112 132 Q112 118 130 118 Q148 118 148 132 L148 138 L112 138 Z"
        fill="#F5A623" />

      {/* ── Login bar (bottom of screen) ───────────── */}
      <rect x="72" y="205" width="86" height="12" rx="6"
        fill="#F5A623" opacity="0.85" />

      {/* ── White card frame ───────────────────────── */}
      <rect x="30" y="10" width="168" height="280" rx="24" ry="24"
        fill="none" stroke="white" strokeWidth="3" opacity="0.15" />

      {/* ── Decorative lines (bottom left of screen) ─ */}
      <rect x="40" y="295" width="4" height="40" rx="2"
        fill="white" opacity="0.4" />
      <rect x="50" y="300" width="4" height="34" rx="2"
        fill="white" opacity="0.25" />
    </svg>
  );
}
