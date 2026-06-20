import React from "react";
import Navbar from "../Navbar/Navbar";
import LeftSidebar from "../Sidebar/LeftSidebar";
import RightSidebar from "../Sidebar/RightSidebar";

/**
 * AppShell — true 3-column fixed layout.
 *
 * ┌─────────────────────────────────────────────────────┐  ← h-16, sticky z-50
 * │                  Navbar                             │
 * ├──────────┬──────────────────────────┬───────────────┤  ← calc(100vh - 4rem)
 * │  Left    │   Central (scrollable)   │  Right        │
 * │ Sidebar  │                          │  Sidebar      │
 * │ (fixed h)│  overflow-y: auto        │  (fixed h)    │
 * └──────────┴──────────────────────────┴───────────────┘
 *
 * Key rules:
 * - Outer wrapper: h-screen overflow-hidden  → caps entire page to viewport
 * - Navbar row: h-16 shrink-0               → exact 64px, never grows
 * - Body row: flex-1 overflow-hidden         → fills exact remaining height
 * - Left + Right sidebars: h-full overflow-hidden → match body row height, no overflow
 * - Main: flex-1 overflow-y-auto             → ONLY this scrolls
 */
export default function AppShell({ children }) {
  return (
    <div className="h-screen overflow-hidden flex flex-col bg-surface-muted">

      {/* ── Navbar — fixed height, never scrolls ── */}
      <div className="h-16 shrink-0 z-50">
        <Navbar />
      </div>

      {/* ── Body row — fills remaining height exactly ── */}
      <div className="flex flex-1 overflow-hidden">

        {/* Left sidebar — full height of body row, internal scroll via Radix */}
        <div className="h-full shrink-0">
          <LeftSidebar />
        </div>

        {/* Central content — only this area scrolls */}
        <main className="flex-1 overflow-y-auto min-w-0 px-6 py-5">
          {children}
        </main>

        {/* Right sidebar — full height of body row, internal scroll via Radix */}
        <div className="h-full shrink-0">
          <RightSidebar />
        </div>

      </div>
    </div>
  );
}
