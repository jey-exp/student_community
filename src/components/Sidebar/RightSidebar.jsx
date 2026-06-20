import React, { useState } from "react";
import * as ScrollArea from "@radix-ui/react-scroll-area";
import * as Separator from "@radix-ui/react-separator";
import { HiCalendarDays, HiChatBubbleLeftRight, HiPaperAirplane, HiArrowRight } from "react-icons/hi2";
import Avatar from "../ui/Avatar";
import { useApp } from "../../context/AppContext";

// ── Upcoming Events panel ─────────────────────────────────────────────────────
function UpcomingEventsPanel() {
  const { events, toggleEnroll } = useApp();
  const enrolled = events.filter(e => e.enrolledByMe);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-4 pt-4 pb-2 shrink-0">
        <div className="flex items-center gap-2">
          <HiCalendarDays className="h-4 w-4 text-brand" />
          <span className="text-sm font-bold text-text-primary">Upcoming Events</span>
        </div>
        <span className="text-[11px] text-text-muted font-medium">
          {enrolled.length} enrolled
        </span>
      </div>

      <ScrollArea.Root className="flex-1 overflow-hidden">
        <ScrollArea.Viewport className="h-full w-full px-3 pb-3">
          {enrolled.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full py-8 text-center">
              <HiCalendarDays className="h-10 w-10 text-text-muted mb-2" />
              <p className="text-xs text-text-muted">No enrolled events yet</p>
            </div>
          ) : (
            <div className="flex flex-col gap-2.5">
              {enrolled.map(event => (
                <div
                  key={event.id}
                  className="relative overflow-hidden rounded-xl bg-gray-900 h-16 flex items-center cursor-pointer group"
                >
                  {/* background image */}
                  <img
                    src={event.posterUrl}
                    alt={event.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-60 transition-opacity"
                  />
                  {/* gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
                  {/* content */}
                  <div className="relative z-10 flex items-center justify-between w-full px-3">
                    <div className="min-w-0">
                      <p className="text-white text-xs font-semibold truncate max-w-[130px]">
                        {event.title}
                      </p>
                      <p className="text-white/60 text-[10px] truncate">{event.dates}</p>
                    </div>
                    <HiArrowRight className="h-4 w-4 text-white/70 shrink-0" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar orientation="vertical" className="flex w-1 p-px">
          <ScrollArea.Thumb className="relative flex-1 rounded-full bg-border-strong" />
        </ScrollArea.Scrollbar>
      </ScrollArea.Root>
    </div>
  );
}

// ── Private Messages panel ────────────────────────────────────────────────────
function PrivateMessagesPanel() {
  const { chats, sendMessage, markRead, user } = useApp();
  const [activeChat, setActiveChat] = useState(null);
  const [draft, setDraft] = useState("");

  const openChat = (ch) => {
    markRead(ch.id);
    setActiveChat(ch.id);
  };

  const currentChat = chats.find(c => c.id === activeChat);

  const handleSend = (e) => {
    e.preventDefault();
    if (!draft.trim() || !activeChat) return;
    sendMessage(activeChat, draft.trim());
    setDraft("");
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-4 pt-4 pb-2 shrink-0">
        <div className="flex items-center gap-2">
          <HiChatBubbleLeftRight className="h-4 w-4 text-brand" />
          <span className="text-sm font-bold text-text-primary">Messages</span>
        </div>
        {activeChat && (
          <button
            onClick={() => setActiveChat(null)}
            className="text-[11px] text-brand font-semibold hover:underline"
          >
            ← Back
          </button>
        )}
      </div>

      {/* Contact list */}
      {!activeChat && (
        <ScrollArea.Root className="flex-1 overflow-hidden">
          <ScrollArea.Viewport className="h-full w-full px-3 pb-3">
            <div className="flex flex-col gap-1">
              {chats.map(ch => (
                <button
                  key={ch.id}
                  onClick={() => openChat(ch)}
                  className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-surface-subtle transition-colors w-full text-left"
                >
                  <Avatar src={ch.contact.avatarUrl} fallback={ch.contact.name} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-text-primary truncate">
                      {ch.contact.name}
                    </p>
                    <p className="text-[10px] text-text-muted truncate">
                      {ch.messages[ch.messages.length - 1]?.text}
                    </p>
                  </div>
                  {ch.unread > 0 && (
                    <span className="h-4 w-4 rounded-full bg-brand text-white text-[9px] font-bold flex items-center justify-center shrink-0">
                      {ch.unread}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar orientation="vertical" className="flex w-1 p-px">
            <ScrollArea.Thumb className="relative flex-1 rounded-full bg-border-strong" />
          </ScrollArea.Scrollbar>
        </ScrollArea.Root>
      )}

      {/* Chat window */}
      {activeChat && currentChat && (
        <>
          <div className="flex items-center gap-2 px-4 pb-2 shrink-0">
            <Avatar src={currentChat.contact.avatarUrl} fallback={currentChat.contact.name} size="xs" />
            <span className="text-xs font-semibold text-text-primary">{currentChat.contact.name}</span>
          </div>
          <ScrollArea.Root className="flex-1 overflow-hidden">
            <ScrollArea.Viewport className="h-full w-full px-3">
              <div className="flex flex-col gap-2 pb-2">
                {currentChat.messages.map((msg, i) => {
                  const mine = msg.from === user.id;
                  return (
                    <div key={i} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
                      <div className={`max-w-[80%] px-3 py-1.5 rounded-2xl text-[11px] leading-snug
                        ${mine
                          ? "bg-brand text-white rounded-br-sm"
                          : "bg-surface-subtle text-text-primary rounded-bl-sm"
                        }`}
                      >
                        {msg.text}
                        <span className={`block text-[9px] mt-0.5 ${mine ? "text-white/60" : "text-text-muted"}`}>
                          {msg.time}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea.Viewport>
            <ScrollArea.Scrollbar orientation="vertical" className="flex w-1 p-px">
              <ScrollArea.Thumb className="relative flex-1 rounded-full bg-border-strong" />
            </ScrollArea.Scrollbar>
          </ScrollArea.Root>
          <form onSubmit={handleSend} className="px-3 pb-3 pt-1 flex gap-2 shrink-0">
            <input
              value={draft}
              onChange={e => setDraft(e.target.value)}
              placeholder="Type a message…"
              className="flex-1 text-[11px] rounded-xl border border-border px-3 py-2 outline-none focus:border-brand focus:ring-1 focus:ring-brand/20 bg-white"
            />
            <button
              type="submit"
              className="h-8 w-8 rounded-xl bg-brand text-white flex items-center justify-center hover:bg-brand-dark transition-colors shrink-0"
            >
              <HiPaperAirplane className="h-3.5 w-3.5" />
            </button>
          </form>
        </>
      )}
    </div>
  );
}

// ── Composed Right Sidebar ────────────────────────────────────────────────────
export default function RightSidebar() {
  return (
    <aside className="w-64 h-full flex flex-col bg-white border-l border-border overflow-hidden">
      {/* Top half — upcoming events */}
      <div className="flex flex-col" style={{ height: "50%" }}>
        <UpcomingEventsPanel />
      </div>

      <Separator.Root className="h-px bg-border shrink-0" />

      {/* Bottom half — private messages */}
      <div className="flex flex-col min-h-0" style={{ height: "50%" }}>
        <PrivateMessagesPanel />
      </div>
    </aside>
  );
}
