import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { HiMagnifyingGlass, HiBell, HiChevronDown } from "react-icons/hi2";
import * as Tooltip from "@radix-ui/react-tooltip";
import Avatar from "../ui/Avatar";
import SearchModal from "../Search/SearchModal";
import { useApp } from "../../context/AppContext";
import { logo } from "../../assets";

export default function Navbar() {
  const { user, searchQuery } = useApp();
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <Tooltip.Provider delayDuration={400}>
        <header className="h-full w-full bg-white border-b border-border shadow-sm flex items-center px-4 gap-4">

          {/* ── Brand ───────────────────────────── */}
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 shrink-0 focus-visible:outline-none"
          >
            <img src={logo} alt="Campusji" className="h-9 w-auto object-contain" />
          </button>

          {/* ── Search trigger ──────────────────── */}
          <div className="flex-1 max-w-xl mx-auto">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-2xl
                border border-border bg-surface-muted text-sm text-text-muted
                hover:border-brand hover:bg-white hover:shadow-card
                transition-all text-left focus-visible:outline-none
                focus-visible:ring-2 focus-visible:ring-brand/40"
            >
              <HiMagnifyingGlass className="h-4 w-4 shrink-0 text-text-muted" />
              <span className="flex-1 truncate">
                {searchQuery
                  ? <span className="text-text-primary font-medium">{searchQuery}</span>
                  : "Search communities, events, notes…"
                }
              </span>
              <kbd className="hidden sm:inline-flex items-center gap-0.5 text-[10px]
                font-mono text-text-muted bg-white border border-border
                rounded-lg px-1.5 py-0.5 shrink-0">
                ⌘K
              </kbd>
            </button>
          </div>

          {/* ── Right actions ───────────────────── */}
          <div className="flex items-center gap-3 ml-auto shrink-0">

            {/* Notifications */}
            <Tooltip.Root>
              <Tooltip.Trigger asChild>
                <button className="relative p-2 rounded-xl hover:bg-surface-subtle
                  transition-colors text-text-secondary">
                  <HiBell className="h-5 w-5" />
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-brand" />
                </button>
              </Tooltip.Trigger>
              <Tooltip.Portal>
                <Tooltip.Content side="bottom"
                  className="bg-gray-900 text-white text-xs px-2 py-1 rounded-lg shadow-lg z-[100]">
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

      {/* ── Search modal — rendered outside the header DOM ── */}
      <SearchModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
