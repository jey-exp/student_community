import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { HiMagnifyingGlass, HiBell, HiChevronDown, HiXMark } from "react-icons/hi2";
import * as Tooltip from "@radix-ui/react-tooltip";
import Avatar from "../ui/Avatar";
import { useApp } from "../../context/AppContext";
import { logo } from "../../assets";

export default function Navbar() {
  const { user, searchQuery, setSearchQuery } = useApp();
  const navigate  = useNavigate();
  const { pathname, search: locationSearch } = useLocation();

  // Local draft — only committed to context + routing on Enter
  const [draft, setDraft] = useState(searchQuery);

  // If user navigates away from /search, clear the draft
  useEffect(() => {
    if (pathname !== "/search") setDraft("");
  }, [pathname]);

  // Keep draft in sync if context query changes (e.g. cleared from search page)
  useEffect(() => {
    setDraft(searchQuery);
  }, [searchQuery]);

  const commit = (q) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    setSearchQuery(trimmed);
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") commit(draft);
    if (e.key === "Escape") {
      setDraft("");
      setSearchQuery("");
      if (pathname === "/search") navigate(-1);
    }
  };

  const clearSearch = () => {
    setDraft("");
    setSearchQuery("");
    if (pathname === "/search") navigate(-1);
  };

  const isSearchPage = pathname === "/search";

  return (
    <Tooltip.Provider delayDuration={400}>
      <header className="h-full w-full bg-white border-b border-border shadow-sm flex items-center px-4 gap-4">

        {/* ── Brand ─────────────────────────────── */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 shrink-0 focus-visible:outline-none"
        >
          <img src={logo} alt="Campusji" className="h-9 w-auto object-contain" />
        </button>

        {/* ── Universal Search ──────────────────── */}
        <div className="flex-1 max-w-xl mx-auto">
          <div className="relative flex items-center w-full">
            {/* Leading icon */}
            <span className="absolute left-3 text-text-muted pointer-events-none z-10">
              <HiMagnifyingGlass className="h-4 w-4" />
            </span>

            <input
              type="search"
              value={draft}
              onChange={e => setDraft(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search communities, events, notes…  ↵ Enter"
              className={`w-full rounded-2xl border pl-10 pr-9 py-2.5 text-sm
                placeholder:text-text-muted outline-none transition-all bg-surface-muted
                ${isSearchPage
                  ? "border-brand ring-2 ring-brand/20"
                  : "border-border focus:border-brand focus:ring-2 focus:ring-brand/20"
                }`}
            />

            {/* Clear button */}
            {draft && (
              <button
                onClick={clearSearch}
                className="absolute right-3 text-text-muted hover:text-text-primary transition-colors"
                aria-label="Clear search"
              >
                <HiXMark className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* ── Right actions ─────────────────────── */}
        <div className="flex items-center gap-3 ml-auto shrink-0">

          {/* Notifications */}
          <Tooltip.Root>
            <Tooltip.Trigger asChild>
              <button className="relative p-2 rounded-xl hover:bg-surface-subtle transition-colors text-text-secondary">
                <HiBell className="h-5 w-5" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-brand" />
              </button>
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Content
                side="bottom"
                className="bg-gray-900 text-white text-xs px-2 py-1 rounded-lg shadow-lg z-[100]"
              >
                Notifications
                <Tooltip.Arrow className="fill-gray-900" />
              </Tooltip.Content>
            </Tooltip.Portal>
          </Tooltip.Root>

          {/* Profile chip */}
          <button className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-2xl
            hover:bg-surface-subtle transition-colors border border-border">
            <Avatar src={user.avatarUrl} fallback={user.name} size="sm" />
            <div className="hidden sm:flex flex-col items-start leading-none">
              <span className="text-xs font-semibold text-text-primary truncate max-w-[90px]">
                {user.name.split(" ")[0]}
              </span>
              <span className="text-[10px] text-text-muted">{user.year}</span>
            </div>
            <HiChevronDown className="h-3 w-3 text-text-muted" />
          </button>
        </div>
      </header>
    </Tooltip.Provider>
  );
}
