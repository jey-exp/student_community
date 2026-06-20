import React from "react";
import * as ScrollArea from "@radix-ui/react-scroll-area";
import * as Separator from "@radix-ui/react-separator";
import {
  HiHome,
  HiCalendarDays,
  HiDocumentText,
  HiCog6Tooth,
  HiArrowRightOnRectangle,
} from "react-icons/hi2";
import { useApp } from "../../context/AppContext";
import Avatar from "../ui/Avatar";
import { useNavigate, useLocation } from "react-router-dom";

const NAV_ITEMS = [
  { id: "home",   label: "Home",   icon: HiHome,         path: "/"        },
  { id: "events", label: "Events", icon: HiCalendarDays, path: "/events"  },
  { id: "notes",  label: "Notes",  icon: HiDocumentText, path: "/notes"   },
];

export default function LeftSidebar() {
  const { communities, user } = useApp();
  const navigate  = useNavigate();
  const { pathname } = useLocation();
  const joinedCommunities = communities.filter(c => c.joined);

  // Derive active tab from the URL — always in sync
  const activeId = NAV_ITEMS.find(n => n.path === pathname)?.id ?? "home";

  return (
    <aside className="flex flex-col w-60 h-full bg-brand overflow-hidden">

      {/* ── User mini-profile ─────────────────────── */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-white/20">
        <Avatar src={user.avatarUrl} fallback={user.name} size="md" className="ring-2 ring-white/50" />
        <div className="min-w-0">
          <p className="text-white text-sm font-semibold truncate">{user.name}</p>
          <p className="text-white/70 text-[11px] truncate">{user.email}</p>
        </div>
      </div>

      {/* ── Primary navigation ────────────────────── */}
      <nav className="px-3 pt-4 pb-2 flex flex-col gap-1">
        {NAV_ITEMS.map(({ id, label, icon: Icon, path }) => {
          const active = activeId === id;
          return (
            <button
              key={id}
              onClick={() => navigate(path)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all w-full text-left
                ${active
                  ? "bg-white text-brand shadow-md"
                  : "text-white/90 hover:bg-white/15 hover:text-white"
                }`}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {label}
            </button>
          );
        })}
      </nav>

      <Separator.Root className="h-px bg-white/20 mx-4 my-1" />

      {/* ── Joined Communities ────────────────────── */}
      <div className="px-4 pt-2 pb-1">
        <p className="text-white/60 text-[10px] font-bold uppercase tracking-widest mb-2">
          My Communities
        </p>
      </div>

      <ScrollArea.Root className="flex-1 overflow-hidden">
        <ScrollArea.Viewport className="h-full w-full px-3 pb-4">
          <div className="flex flex-col gap-0.5">
            {joinedCommunities.map(c => (
              <button
                key={c.id}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-white/90 hover:bg-white/15 hover:text-white transition-all w-full text-left"
              >
                <span className="text-base leading-none">{c.icon}</span>
                <span className="truncate font-medium">{c.name}</span>
                <span className="ml-auto text-[10px] text-white/50 shrink-0">
                  {c.members > 999 ? `${(c.members / 1000).toFixed(1)}k` : c.members}
                </span>
              </button>
            ))}
          </div>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar
          orientation="vertical"
          className="flex w-1 touch-none select-none p-px"
        >
          <ScrollArea.Thumb className="relative flex-1 rounded-full bg-white/30" />
        </ScrollArea.Scrollbar>
      </ScrollArea.Root>

      {/* ── Bottom actions ────────────────────────── */}
      <Separator.Root className="h-px bg-white/20 mx-4" />
      <div className="px-3 py-3 flex flex-col gap-1">
        <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/80 hover:bg-white/15 transition-all w-full text-left">
          <HiCog6Tooth className="h-5 w-5 shrink-0" />
          Settings
        </button>
        <button
          onClick={() => navigate("/login")}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/80 hover:bg-white/15 transition-all w-full text-left"
        >
          <HiArrowRightOnRectangle className="h-5 w-5 shrink-0" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
