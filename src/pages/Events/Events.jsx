import React, { useState } from "react";
import {
  HiMagnifyingGlass,
  HiCalendarDays,
  HiTicket,
  HiCheckCircle,
  HiSparkles,
} from "react-icons/hi2";
import AppShell from "../../components/layout/AppShell";
import EventCard from "../../components/Events/EventCard";
import Input from "../../components/ui/Input";
import { useApp } from "../../context/AppContext";

// ─── Filter chip definitions ──────────────────────────────────────────────────
const FILTERS = [
  { id: "all",      label: "All Events",  Icon: HiSparkles    },
  { id: "enrolled", label: "Enrolled",    Icon: HiCheckCircle },
  { id: "free",     label: "Free",        Icon: HiTicket      },
  { id: "upcoming", label: "Upcoming",    Icon: HiCalendarDays },
];

export default function Events() {
  const { events } = useApp();
  const [search,  setSearch]  = useState("");
  const [filter,  setFilter]  = useState("all");

  // ── Derive filtered list ──────────────────────────────────────────────────
  const filtered = events.filter(e => {
    const q = search.toLowerCase();
    const matchSearch =
      e.title.toLowerCase().includes(q) ||
      e.location.toLowerCase().includes(q) ||
      e.eligibility.toLowerCase().includes(q);

    if (!matchSearch) return false;

    switch (filter) {
      case "enrolled": return e.enrolledByMe;
      case "free":     return e.entryFee.toLowerCase().includes("free");
      case "upcoming": {
        const deadline = new Date(e.lastDateToApply);
        return deadline >= new Date();
      }
      default: return true;
    }
  });

  // ── Stats bar numbers ─────────────────────────────────────────────────────
  const enrolledCount = events.filter(e => e.enrolledByMe).length;
  const freeCount     = events.filter(e => e.entryFee.toLowerCase().includes("free")).length;
  const upcomingCount = events.filter(e => new Date(e.lastDateToApply) >= new Date()).length;

  return (
    <AppShell>
      <div className="w-full max-w-5xl mx-auto">

        {/* ── Page header ───────────────────────────── */}
        <div className="mb-5">
          <h1 className="text-2xl font-extrabold text-text-primary tracking-tight mb-1">
            Events
          </h1>
          <p className="text-sm text-text-muted">
            Discover and enroll in campus events happening around you.
          </p>
        </div>

        {/* ── Stats strip ───────────────────────────── */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { label: "Total Events",    value: events.length,  color: "bg-surface-subtle text-text-primary" },
            { label: "You're Enrolled", value: enrolledCount,  color: "bg-brand-lighter text-brand"         },
            { label: "Free to Attend",  value: freeCount,      color: "bg-blue-50 text-blue-600"            },
          ].map(s => (
            <div
              key={s.label}
              className={`rounded-2xl px-4 py-3 flex items-center justify-between ${s.color} border border-border/60`}
            >
              <span className="text-xs font-semibold">{s.label}</span>
              <span className="text-xl font-extrabold">{s.value}</span>
            </div>
          ))}
        </div>

        {/* ── Search + filters row ──────────────────── */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-6">
          {/* Search */}
          <div className="w-full sm:max-w-xs">
            <Input
              icon={<HiMagnifyingGlass className="h-4 w-4" />}
              placeholder="Search events, locations…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          {/* Filter chips */}
          <div className="flex items-center gap-2 flex-wrap">
            {FILTERS.map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={() => setFilter(id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold
                  transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50
                  ${filter === id
                    ? "bg-brand text-white shadow-green"
                    : "bg-white border border-border text-text-secondary hover:border-brand hover:text-brand"
                  }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* ── Results count ─────────────────────────── */}
        {search && (
          <p className="text-xs text-text-muted mb-3">
            {filtered.length} result{filtered.length !== 1 ? "s" : ""} for "{search}"
          </p>
        )}

        {/* ── Grid ──────────────────────────────────── */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <HiCalendarDays className="h-14 w-14 text-border-strong mb-4" />
            <p className="text-sm font-bold text-text-secondary mb-1">No events found</p>
            <p className="text-xs text-text-muted">
              {search ? `No results for "${search}" — try a different search.` : "Try a different filter."}
            </p>
            {filter !== "all" && (
              <button
                onClick={() => setFilter("all")}
                className="mt-3 text-xs font-semibold text-brand hover:underline"
              >
                Clear filter
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
