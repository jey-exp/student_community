import React, { useEffect, useRef, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  HiMagnifyingGlass, HiXMark, HiClock,
  HiUserGroup, HiCalendarDays, HiDocumentText,
  HiChatBubbleOvalLeft, HiArrowUpRight,
} from "react-icons/hi2";
import { useApp } from "../../context/AppContext";

/* ─── Scope filter tabs ──────────────────────────────────────────────────── */
const SCOPES = [
  { id: "all",         label: "All",         icon: HiMagnifyingGlass  },
  { id: "communities", label: "Communities", icon: HiUserGroup        },
  { id: "events",      label: "Events",      icon: HiCalendarDays     },
  { id: "notes",       label: "Notes",       icon: HiDocumentText     },
  { id: "posts",       label: "Posts",       icon: HiChatBubbleOvalLeft},
];

/* ─── Relevance scorer ───────────────────────────────────────────────────── */
function matches(text = "", q = "") {
  return text.toLowerCase().includes(q.toLowerCase());
}

/* ─── Highlight matched text ─────────────────────────────────────────────── */
function Highlighted({ text, query }) {
  if (!query) return <span>{text}</span>;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return <span>{text}</span>;
  return (
    <span>
      {text.slice(0, idx)}
      <mark className="bg-brand/20 text-brand font-bold not-italic rounded-sm px-0.5">
        {text.slice(idx, idx + query.length)}
      </mark>
      {text.slice(idx + query.length)}
    </span>
  );
}

/* ─── Diagonal arrow icon (≈75° = northeast) ────────────────────────────── */
function DiagonalArrow({ className = "" }) {
  return (
    /* rotate(−15deg) tilts the standard NE arrow to ≈75° from horizontal */
    <span className={`inline-flex items-center justify-center ${className}`}
      style={{ transform: "rotate(-15deg)" }}>
      <HiArrowUpRight className="h-3.5 w-3.5" />
    </span>
  );
}

/* ─── Single suggestion row ──────────────────────────────────────────────── */
function SuggestionRow({ icon: Icon, label, meta, query, onClick, onArrowClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex items-center gap-3 w-full px-4 py-2.5 rounded-xl
        hover:bg-surface-subtle transition-colors text-left"
    >
      {/* Type icon */}
      <span className="h-7 w-7 rounded-lg bg-brand-lighter flex items-center justify-center shrink-0">
        <Icon className="h-3.5 w-3.5 text-brand" />
      </span>

      {/* Label */}
      <span className="flex-1 min-w-0 text-sm text-text-primary truncate font-medium">
        <Highlighted text={label} query={query} />
      </span>

      {/* Meta tag */}
      {meta && (
        <span className="text-[10px] text-text-muted bg-surface-subtle
          px-2 py-0.5 rounded-full shrink-0 border border-border">
          {meta}
        </span>
      )}

      {/* Diagonal arrow — fills query bar with this suggestion */}
      <button
        type="button"
        aria-label="Fill search"
        onClick={e => { e.stopPropagation(); onArrowClick?.(); }}
        className="opacity-0 group-hover:opacity-100 transition-opacity
          h-6 w-6 rounded-lg bg-brand text-white flex items-center justify-center
          hover:bg-brand-dark shrink-0 ml-1"
      >
        <DiagonalArrow />
      </button>
    </button>
  );
}

/* ─── Recent search pill ─────────────────────────────────────────────────── */
function RecentPill({ text, onSelect, onRemove }) {
  return (
    <span className="group flex items-center gap-1.5 pl-3 pr-1.5 py-1.5
      bg-surface-subtle hover:bg-brand-lighter border border-border hover:border-brand/30
      rounded-full text-xs font-medium text-text-secondary hover:text-brand
      transition-colors cursor-pointer"
      onClick={onSelect}
    >
      <DiagonalArrow className="text-brand" />
      {text}
      <button
        type="button"
        aria-label="Remove"
        onClick={e => { e.stopPropagation(); onRemove(); }}
        className="ml-0.5 h-4 w-4 rounded-full hover:bg-red-100 hover:text-red-500
          flex items-center justify-center transition-colors opacity-60 group-hover:opacity-100"
      >
        <HiXMark className="h-3 w-3" />
      </button>
    </span>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   SearchModal
══════════════════════════════════════════════════════════════════════════ */
export default function SearchModal({ open, onClose }) {
  const navigate  = useNavigate();
  const {
    communities, events, notes, posts,
    searchQuery, setSearchQuery,
    recentSearches, addRecentSearch, removeRecentSearch,
  } = useApp();

  const [draft, setDraft]   = useState("");
  const [scope, setScope]   = useState("all");
  const inputRef            = useRef(null);

  /* Focus input when modal opens */
  useEffect(() => {
    if (open) {
      setDraft(searchQuery ?? "");
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setDraft("");
    }
  }, [open, searchQuery]);

  /* Close on Escape */
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    if (open) window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  /* ── Suggestions derived from draft ──────────────────────────────────── */
  const suggestions = useMemo(() => {
    const q = draft.trim();
    if (!q) return [];
    const results = [];

    if (scope === "all" || scope === "communities") {
      communities
        .filter(c => matches(c.name, q))
        .slice(0, 3)
        .forEach(c => results.push({
          id: `c-${c.id}`, type: "communities",
          icon: HiUserGroup, label: c.name,
          meta: `${c.members.toLocaleString()} members`,
          raw: c,
        }));
    }

    if (scope === "all" || scope === "events") {
      events
        .filter(e => matches(e.title, q) || matches(e.location, q))
        .slice(0, 3)
        .forEach(e => results.push({
          id: `e-${e.id}`, type: "events",
          icon: HiCalendarDays, label: e.title,
          meta: e.dates,
          raw: e,
        }));
    }

    if (scope === "all" || scope === "notes") {
      notes
        .filter(n => matches(n.subjectName, q) || matches(n.subjectCode, q))
        .slice(0, 3)
        .forEach(n => results.push({
          id: `n-${n.id}`, type: "notes",
          icon: HiDocumentText, label: n.subjectName,
          meta: n.subjectCode,
          raw: n,
        }));
    }

    if (scope === "all" || scope === "posts") {
      posts
        .filter(p => matches(p.content, q) || matches(p.communityName, q))
        .slice(0, 2)
        .forEach(p => results.push({
          id: `p-${p.id}`, type: "posts",
          icon: HiChatBubbleOvalLeft,
          label: p.content.slice(0, 60) + (p.content.length > 60 ? "…" : ""),
          meta: p.communityName,
          raw: p,
        }));
    }

    return results.slice(0, 8);
  }, [draft, scope, communities, events, notes, posts]);

  /* ── Commit search ────────────────────────────────────────────────────── */
  const commit = (q, scopeOverride) => {
    const trimmed = (q ?? draft).trim();
    if (!trimmed) return;
    addRecentSearch(trimmed);
    setSearchQuery(trimmed);
    onClose();
    const params = new URLSearchParams({ q: trimmed });
    if (scopeOverride && scopeOverride !== "all") params.set("scope", scopeOverride);
    else if (scope !== "all") params.set("scope", scope);
    navigate(`/search?${params.toString()}`);
  };

  if (!open) return null;

  const showRecents  = draft.trim() === "" && recentSearches.length > 0;
  const showSuggests = draft.trim() !== "" && suggestions.length > 0;

  return (
    /* ── Backdrop ─────────────────────────────────────────────────────── */
    <div
      className="fixed inset-0 z-[200] bg-black/50 backdrop-blur-sm
        animate-overlayShow flex items-start justify-center pt-[10vh] px-4"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* ── Modal box ───────────────────────────────────────────────────── */}
      <div
        className="w-full max-w-2xl bg-white rounded-3xl shadow-dialog
          animate-searchModalShow overflow-hidden"
        style={{ maxHeight: "80vh" }}
      >

        {/* ── Search input row ────────────────────────────────────── */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-border">
          <HiMagnifyingGlass className="h-5 w-5 text-brand shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={draft}
            onChange={e => setDraft(e.target.value)}
            onKeyDown={e => {
              if (e.key === "Enter") commit();
              if (e.key === "Escape") onClose();
            }}
            placeholder="Search for anything…"
            className="flex-1 text-base text-text-primary placeholder:text-text-muted
              outline-none bg-transparent font-medium"
          />
          {draft && (
            <button
              onClick={() => setDraft("")}
              className="h-6 w-6 rounded-full bg-surface-subtle hover:bg-border
                flex items-center justify-center transition-colors shrink-0"
              aria-label="Clear"
            >
              <HiXMark className="h-3.5 w-3.5 text-text-muted" />
            </button>
          )}
          <button
            onClick={onClose}
            className="text-xs font-semibold text-text-muted hover:text-text-primary
              transition-colors shrink-0 ml-1"
          >
            Esc
          </button>
        </div>

        {/* ── Scope filter tabs ────────────────────────────────────── */}
        <div className="flex items-center gap-1 px-4 pt-3 pb-2 border-b border-border overflow-x-auto">
          {SCOPES.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setScope(id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold
                whitespace-nowrap transition-all shrink-0
                ${scope === id
                  ? "bg-brand text-white shadow-green"
                  : "text-text-secondary hover:bg-surface-subtle hover:text-text-primary"
                }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </div>

        {/* ── Body ─────────────────────────────────────────────────── */}
        <div className="overflow-y-auto" style={{ maxHeight: "calc(80vh - 130px)" }}>

          {/* Recent searches */}
          {showRecents && (
            <div className="px-5 py-4">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[11px] font-bold text-text-muted uppercase tracking-widest
                  flex items-center gap-1.5">
                  <HiClock className="h-3.5 w-3.5" />
                  Recent searches
                </p>
                <button
                  onClick={() => recentSearches.forEach(s => removeRecentSearch(s))}
                  className="text-[10px] text-text-muted hover:text-red-500 font-semibold transition-colors"
                >
                  Clear all
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map(s => (
                  <RecentPill
                    key={s}
                    text={s}
                    onSelect={() => { setDraft(s); setTimeout(() => inputRef.current?.focus(), 0); }}
                    onRemove={() => removeRecentSearch(s)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Suggestions */}
          {showSuggests && (
            <div className="px-3 py-3">
              <p className="text-[11px] font-bold text-text-muted uppercase tracking-widest
                px-2 mb-2 flex items-center gap-1.5">
                <HiMagnifyingGlass className="h-3.5 w-3.5" />
                Suggestions
              </p>
              <div className="flex flex-col gap-0.5">
                {suggestions.map(s => (
                  <SuggestionRow
                    key={s.id}
                    icon={s.icon}
                    label={s.label}
                    meta={s.meta}
                    query={draft}
                    onClick={() => commit(s.label, s.type)}
                    onArrowClick={() => {
                      setDraft(s.label);
                      inputRef.current?.focus();
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* No suggestions state */}
          {draft.trim() !== "" && suggestions.length === 0 && (
            <div className="flex flex-col items-center py-10 text-center px-6">
              <HiMagnifyingGlass className="h-10 w-10 text-border-strong mb-2" />
              <p className="text-sm font-semibold text-text-secondary">No suggestions</p>
              <p className="text-xs text-text-muted mt-1">
                Press <kbd className="px-1.5 py-0.5 rounded bg-surface-subtle border border-border font-mono text-[10px]">Enter</kbd> to search anyway
              </p>
            </div>
          )}

          {/* Empty state (no draft, no recents) */}
          {!showRecents && !draft.trim() && (
            <div className="flex flex-col items-center py-10 text-center px-6">
              <HiMagnifyingGlass className="h-10 w-10 text-border-strong mb-2" />
              <p className="text-sm font-semibold text-text-secondary">Start typing to search</p>
              <p className="text-xs text-text-muted mt-1">
                Find communities, events, notes and posts
              </p>
            </div>
          )}
        </div>

        {/* ── Footer ───────────────────────────────────────────────── */}
        {draft.trim() && (
          <div className="px-5 py-3 border-t border-border bg-surface-muted flex items-center justify-between">
            <p className="text-xs text-text-muted">
              Searching in <span className="font-semibold text-text-secondary capitalize">{scope}</span>
            </p>
            <button
              onClick={() => commit()}
              className="flex items-center gap-1.5 px-4 py-1.5 bg-brand text-white
                text-xs font-bold rounded-xl hover:bg-brand-dark transition-colors shadow-green"
            >
              <HiMagnifyingGlass className="h-3.5 w-3.5" />
              Search
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
