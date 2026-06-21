import React, { useMemo, useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import * as Dialog from "@radix-ui/react-dialog";
import * as Tabs from "../../components/ui/Tabs";
import { SelectBox } from "../../components/ui/Select";
import AppShell from "../../components/layout/AppShell";
import { useApp } from "../../context/AppContext";
import {
  HiMagnifyingGlass, HiUserGroup, HiCalendarDays,
  HiDocumentText, HiCheckCircle, HiXMark, HiCurrencyRupee,
  HiMapPin, HiClock, HiUserGroup as HiElig, HiTicket,
  HiArrowTopRightOnSquare, HiFunnel,
} from "react-icons/hi2";
import { FaInstagram, FaGlobe, FaTwitter } from "react-icons/fa";

// ─── Sort options ─────────────────────────────────────────────────────────────
const SORT_OPTIONS = [
  { value: "relevance", label: "Relevance"    },
  { value: "az",        label: "A → Z"        },
  { value: "za",        label: "Z → A"        },
  { value: "recent",    label: "Most Recent"  },
  { value: "popular",   label: "Popularity"   },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function fmtDate(iso) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric", month: "long", year: "numeric",
  });
}
function isFree(fee) { return fee.toLowerCase().includes("free"); }

function highlight(text, query) {
  if (!query) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="bg-brand-lighter text-brand font-bold rounded px-0.5">
        {text.slice(idx, idx + query.length)}
      </mark>
      {text.slice(idx + query.length)}
    </>
  );
}

function score(text, query) {
  const t = text.toLowerCase(), q = query.toLowerCase();
  if (t.startsWith(q)) return 3;
  if (t.includes(q))   return 2;
  return 0;
}

// ─── Event modal (reused from EventCard logic) ────────────────────────────────
function SocialLink({ type, href }) {
  const map = {
    instagram: { Icon: FaInstagram, label: "Instagram", color: "hover:text-pink-500" },
    twitter:   { Icon: FaTwitter,   label: "Twitter",   color: "hover:text-sky-500"  },
    website:   { Icon: FaGlobe,     label: "Website",   color: "hover:text-brand"    },
  };
  const entry = map[type];
  if (!entry) return null;
  const { Icon, label, color } = entry;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      className={`flex items-center gap-1.5 text-text-secondary text-xs font-medium
        transition-colors px-3 py-1.5 rounded-lg border border-border
        hover:border-transparent hover:bg-surface-subtle ${color}`}>
      <Icon className="h-4 w-4" />{label}
      <HiArrowTopRightOnSquare className="h-3 w-3 opacity-60" />
    </a>
  );
}

function MetaRow({ icon: Icon, label, value, highlight: hl = false }) {
  return (
    <div className="flex items-start gap-3 py-3 border-b border-border last:border-0">
      <div className="h-8 w-8 rounded-lg bg-brand-lighter flex items-center justify-center shrink-0">
        <Icon className="h-4 w-4 text-brand" />
      </div>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold text-text-muted uppercase tracking-wide mb-0.5">{label}</p>
        <p className={`text-sm font-medium leading-snug ${hl ? "text-brand font-bold" : "text-text-primary"}`}>{value}</p>
      </div>
    </div>
  );
}

function EventDetailModal({ event, open, onClose }) {
  const { toggleEnroll } = useApp();
  return (
    <Dialog.Root open={open} onOpenChange={v => !v && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm
          data-[state=open]:animate-overlayShow data-[state=closed]:animate-overlayHide" />
        <Dialog.Content className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          w-[min(92vw,560px)] max-h-[88vh] overflow-y-auto bg-white rounded-3xl shadow-dialog
          focus:outline-none data-[state=open]:animate-contentShow data-[state=closed]:animate-contentHide"
          onInteractOutside={onClose} onEscapeKeyDown={onClose}>
          <div className="relative h-52 w-full overflow-hidden rounded-t-3xl bg-gray-100">
            <img src={event.posterUrl} alt={event.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <Dialog.Close asChild>
              <button onClick={onClose}
                className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white/20 hover:bg-white/40
                  backdrop-blur-sm flex items-center justify-center transition-colors
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                <HiXMark className="h-4 w-4 text-white" />
              </button>
            </Dialog.Close>
            <div className="absolute bottom-0 left-0 right-0 px-5 pb-4 flex items-end justify-between gap-3">
              <Dialog.Title className="text-xl font-extrabold text-white leading-tight">{event.title}</Dialog.Title>
              {event.enrolledByMe && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-brand
                  bg-brand-lighter px-2.5 py-1 rounded-full border border-brand/30">
                  <HiCheckCircle className="h-3 w-3" />Enrolled
                </span>
              )}
            </div>
          </div>
          <div className="px-5 py-4">
            <div className="rounded-2xl border border-border overflow-hidden mb-4">
              <MetaRow icon={HiCalendarDays}  label="Dates"             value={event.dates} />
              <MetaRow icon={HiMapPin}         label="Location"          value={event.location} />
              <MetaRow icon={HiCurrencyRupee}  label="Entry Fee"         value={event.entryFee} hl={isFree(event.entryFee)} />
              <MetaRow icon={HiClock}          label="Last Date to Apply" value={fmtDate(event.lastDateToApply)} />
              <MetaRow icon={HiElig}           label="Eligibility"        value={event.eligibility} />
            </div>
            {event.socialLinks && Object.keys(event.socialLinks).length > 0 && (
              <div className="mb-5">
                <p className="text-[11px] font-bold text-text-muted uppercase tracking-wide mb-2">Links & Socials</p>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(event.socialLinks).map(([t, h]) => <SocialLink key={t} type={t} href={h} />)}
                </div>
              </div>
            )}
            <button onClick={() => toggleEnroll(event.id)}
              className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-sm
                transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50
                ${event.enrolledByMe
                  ? "bg-surface-subtle text-text-secondary border border-border hover:border-red-300 hover:text-red-500 hover:bg-red-50"
                  : "bg-brand text-white hover:bg-brand-dark shadow-green active:bg-brand-darker"}`}>
              {event.enrolledByMe ? <><HiXMark className="h-4 w-4" />Withdraw Enrollment</>
                                  : <><HiTicket className="h-4 w-4" />Enroll Now</>}
            </button>
            {event.enrolledByMe && (
              <p className="text-center text-[11px] text-brand font-medium mt-2">
                ✓ You're enrolled — check the sidebar for event details
              </p>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

// ─── Result cards ─────────────────────────────────────────────────────────────
function CommunityResult({ community, query, onClick }) {
  return (
    <button onClick={onClick}
      className="group w-full flex items-center gap-4 p-4 bg-white rounded-2xl border border-border
        shadow-card hover:shadow-panel hover:border-brand/40 hover:-translate-y-0.5
        transition-all text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50">
      <div className="h-12 w-12 rounded-2xl bg-brand-lighter flex items-center justify-center
        text-2xl shrink-0 group-hover:scale-110 transition-transform">
        {community.icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-text-primary truncate">
          {highlight(community.name, query)}
        </p>
        <div className="flex items-center gap-1.5 mt-0.5">
          <HiUserGroup className="h-3 w-3 text-text-muted" />
          <span className="text-xs text-text-muted">
            {community.members.toLocaleString()} members
          </span>
          {community.joined && (
            <span className="ml-1 text-[10px] font-bold text-brand bg-brand-lighter px-2 py-0.5 rounded-full">
              Joined
            </span>
          )}
        </div>
      </div>
      <span className="text-xs font-semibold text-brand opacity-0 group-hover:opacity-100
        transition-opacity shrink-0">
        View feed →
      </span>
    </button>
  );
}

function EventResult({ event, query, onOpen }) {
  return (
    <button onClick={onOpen}
      className="group w-full flex items-center gap-4 p-0 bg-white rounded-2xl border border-border
        shadow-card hover:shadow-panel hover:border-brand/40 hover:-translate-y-0.5
        overflow-hidden transition-all text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50">
      <div className="relative h-20 w-28 shrink-0 bg-gray-100">
        <img src={event.posterUrl} alt={event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        {event.enrolledByMe && (
          <span className="absolute top-1 right-1 text-[9px] font-bold text-white bg-brand
            px-1.5 py-0.5 rounded-full">✓</span>
        )}
      </div>
      <div className="flex-1 min-w-0 py-3 pr-4">
        <p className="text-sm font-bold text-text-primary truncate">
          {highlight(event.title, query)}
        </p>
        <div className="flex items-center gap-3 mt-1 flex-wrap">
          <span className="flex items-center gap-1 text-xs text-text-muted">
            <HiCalendarDays className="h-3 w-3 text-brand" />{event.dates}
          </span>
          <span className="flex items-center gap-1 text-xs text-text-muted">
            <HiCurrencyRupee className="h-3 w-3 text-brand" />{event.entryFee}
          </span>
        </div>
        <p className="text-xs text-text-muted mt-0.5 truncate">{event.location}</p>
      </div>
    </button>
  );
}

function NoteResult({ note, query }) {
  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-border shadow-card">
      <div className="h-12 w-12 rounded-2xl bg-blue-50 flex items-center justify-center shrink-0">
        <HiDocumentText className="h-6 w-6 text-blue-500" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-text-primary truncate">
          {highlight(note.subjectName, query)}
        </p>
        <div className="flex items-center gap-3 mt-0.5 flex-wrap">
          <span className="text-xs text-text-muted font-mono">{note.subjectCode}</span>
          <span className="text-xs text-text-muted">{note.department} · Sem {note.semester}</span>
          <span className="text-xs text-text-muted">by {note.uploadedBy}</span>
        </div>
      </div>
      <a href={note.downloadUrl}
        className="shrink-0 px-3 py-1.5 rounded-xl bg-brand text-white text-xs font-bold
          hover:bg-brand-dark transition-colors flex items-center gap-1">
        <HiDocumentText className="h-3.5 w-3.5" />Download
      </a>
    </div>
  );
}

function PostResult({ post, query }) {
  return (
    <div className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-border shadow-card">
      <div className="h-10 w-10 rounded-2xl bg-brand-lighter flex items-center justify-center shrink-0 text-lg">
        {post.author.name.charAt(0)}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1 flex-wrap">
          <span className="text-xs font-bold text-text-primary">{post.author.name}</span>
          <span className="text-[10px] font-semibold text-brand bg-brand-lighter px-2 py-0.5 rounded-full">
            {post.communityName}
          </span>
        </div>
        <p className="text-sm text-text-secondary leading-relaxed line-clamp-2">
          {highlight(post.content, query)}
        </p>
      </div>
      <span className="text-[10px] text-text-muted shrink-0 pt-1">
        {new Date(post.timestamp).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
      </span>
    </div>
  );
}

// ─── Empty state ──────────────────────────────────────────────────────────────
function Empty({ query, category }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <HiMagnifyingGlass className="h-12 w-12 text-border-strong mb-3" />
      <p className="text-sm font-bold text-text-secondary mb-1">
        No {category === "all" ? "results" : category} found
      </p>
      <p className="text-xs text-text-muted">
        Nothing matched <span className="font-semibold text-text-secondary">"{query}"</span>
        {category !== "all" ? ` in ${category}` : ""}. Try a different search term.
      </p>
    </div>
  );
}

// ─── Sort function ────────────────────────────────────────────────────────────
function applySort(items, sortKey, nameField = "name") {
  const arr = [...items];
  switch (sortKey) {
    case "az":      return arr.sort((a, b) => (a[nameField] ?? "").localeCompare(b[nameField] ?? ""));
    case "za":      return arr.sort((a, b) => (b[nameField] ?? "").localeCompare(a[nameField] ?? ""));
    case "popular": return arr.sort((a, b) => (b.members ?? b.likesCount ?? 0) - (a.members ?? a.likesCount ?? 0));
    case "recent":  return arr.sort((a, b) => {
      const da = new Date(a.lastDateToApply ?? a.uploadDate ?? a.timestamp ?? 0);
      const db = new Date(b.lastDateToApply ?? b.uploadDate ?? b.timestamp ?? 0);
      return db - da;
    });
    default: return arr; // relevance — already sorted by score
  }
}

// ─── Filter sidebar ───────────────────────────────────────────────────────────
function FilterSidebar({ filters, setFilters, counts }) {
  const ENTRY_FEE_OPTS = ["All", "Free", "Paid"];
  const STATUS_OPTS    = [
    { id: "enrolled",  label: "Enrolled" },
    { id: "upcoming",  label: "Upcoming" },
  ];

  return (
    <aside className="w-52 shrink-0 flex flex-col gap-4">
      <div className="bg-white rounded-2xl border border-border shadow-card p-4">
        <div className="flex items-center gap-2 mb-3">
          <HiFunnel className="h-4 w-4 text-brand" />
          <span className="text-xs font-bold text-text-primary uppercase tracking-wider">Filters</span>
        </div>

        {/* Entry fee */}
        <div className="mb-4">
          <p className="text-[11px] font-bold text-text-muted uppercase tracking-wide mb-2">Entry Fee</p>
          <div className="flex flex-col gap-1">
            {ENTRY_FEE_OPTS.map(opt => (
              <button key={opt}
                onClick={() => setFilters(f => ({ ...f, entryFee: opt }))}
                className={`text-left text-xs px-3 py-1.5 rounded-lg font-medium transition-colors
                  ${filters.entryFee === opt
                    ? "bg-brand text-white"
                    : "text-text-secondary hover:bg-surface-subtle"}`}>
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Status */}
        <div>
          <p className="text-[11px] font-bold text-text-muted uppercase tracking-wide mb-2">Status</p>
          <div className="flex flex-col gap-1">
            {STATUS_OPTS.map(({ id, label }) => (
              <label key={id}
                className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg cursor-pointer
                  hover:bg-surface-subtle transition-colors">
                <input type="checkbox"
                  checked={filters[id] ?? false}
                  onChange={e => setFilters(f => ({ ...f, [id]: e.target.checked }))}
                  className="accent-brand rounded" />
                <span className="font-medium text-text-secondary">{label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Reset */}
        {(filters.entryFee !== "All" || filters.enrolled || filters.upcoming) && (
          <button
            onClick={() => setFilters({ entryFee: "All", enrolled: false, upcoming: false })}
            className="mt-3 w-full text-xs text-brand font-semibold hover:underline">
            Reset filters
          </button>
        )}
      </div>

      {/* Counts summary */}
      <div className="bg-white rounded-2xl border border-border shadow-card p-4">
        <p className="text-[11px] font-bold text-text-muted uppercase tracking-wide mb-2">Results</p>
        {[
          { label: "Communities", count: counts.communities, icon: "🏘️" },
          { label: "Events",      count: counts.events,      icon: "📅" },
          { label: "Notes",       count: counts.notes,       icon: "📄" },
          { label: "Posts",       count: counts.posts,       icon: "💬" },
        ].map(({ label, count, icon }) => (
          <div key={label} className="flex items-center justify-between py-1.5 border-b border-border last:border-0">
            <span className="text-xs text-text-secondary flex items-center gap-1.5">
              <span>{icon}</span>{label}
            </span>
            <span className="text-xs font-bold text-text-primary">{count}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { communities, events, notes, posts, setCommunityFilter, setSearchQuery } = useApp();

  const query = searchParams.get("q") ?? "";
  // Respect ?scope=events from the modal's scoped search
  const scopeParam = searchParams.get("scope") ?? "all";
  const VALID_TABS = ["all", "communities", "events", "notes", "posts"];
  const [activeTab, setActiveTab] = useState(
    VALID_TABS.includes(scopeParam) ? scopeParam : "all"
  );
  const [sort,      setSort]      = useState("relevance");
  const [filters,   setFilters]   = useState({ entryFee: "All", enrolled: false, upcoming: false });
  const [modalEvent, setModalEvent] = useState(null);

  // Keep activeTab in sync when the URL scope param changes
  useEffect(() => {
    if (VALID_TABS.includes(scopeParam)) setActiveTab(scopeParam);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scopeParam]);

  // ── Search + filter + sort pipeline ──────────────────────────────────────
  const matchedCommunities = useMemo(() => {
    if (!query) return [];
    const raw = communities.filter(c =>
      score(c.name, query) > 0
    ).sort((a, b) => score(b.name, query) - score(a.name, query));
    return applySort(raw, sort, "name");
  }, [communities, query, sort]);

  const matchedEvents = useMemo(() => {
    if (!query) return [];
    let raw = events.filter(e =>
      score(e.title, query) > 0 ||
      score(e.location, query) > 0 ||
      score(e.eligibility, query) > 0
    ).sort((a, b) =>
      (score(b.title, query) + score(b.location, query)) -
      (score(a.title, query) + score(a.location, query))
    );
    if (filters.entryFee === "Free") raw = raw.filter(e => isFree(e.entryFee));
    if (filters.entryFee === "Paid") raw = raw.filter(e => !isFree(e.entryFee));
    if (filters.enrolled)  raw = raw.filter(e => e.enrolledByMe);
    if (filters.upcoming)  raw = raw.filter(e => new Date(e.lastDateToApply) >= new Date());
    return applySort(raw, sort, "title");
  }, [events, query, sort, filters]);

  const matchedNotes = useMemo(() => {
    if (!query) return [];
    const raw = notes.filter(n =>
      score(n.subjectName, query) > 0 ||
      score(n.subjectCode, query) > 0 ||
      score(n.uploadedBy,  query) > 0
    ).sort((a, b) =>
      (score(b.subjectName, query) + score(b.subjectCode, query)) -
      (score(a.subjectName, query) + score(a.subjectCode, query))
    );
    return applySort(raw, sort, "subjectName");
  }, [notes, query, sort]);

  const matchedPosts = useMemo(() => {
    if (!query) return [];
    return posts
      .filter(p =>
        score(p.content, query) > 0 ||
        score(p.communityName, query) > 0 ||
        score(p.author.name, query) > 0
      )
      .sort((a, b) =>
        (score(b.content, query) + score(b.communityName, query)) -
        (score(a.content, query) + score(a.communityName, query))
      );
  }, [posts, query]);

  const total = matchedCommunities.length + matchedEvents.length + matchedNotes.length + matchedPosts.length;

  const counts = {
    communities: matchedCommunities.length,
    events:      matchedEvents.length,
    notes:       matchedNotes.length,
    posts:       matchedPosts.length,
  };

  // ── Navigate to community filtered feed ──────────────────────────────────
  const goToCommunity = (community) => {
    setCommunityFilter(community.id);
    setSearchQuery("");
    navigate("/");
  };

  if (!query) {
    return (
      <AppShell>
        <div className="flex flex-col items-center justify-center py-32 text-center max-w-sm mx-auto">
          <HiMagnifyingGlass className="h-16 w-16 text-border-strong mb-4" />
          <p className="text-base font-bold text-text-secondary mb-1">Start searching</p>
          <p className="text-sm text-text-muted">
            Type in the search bar above and press Enter to find communities, events, and notes.
          </p>
        </div>
      </AppShell>
    );
  }

  const TAB_DEFS = [
    { id: "all",         label: "All Results",  count: total                     },
    { id: "communities", label: "Communities",  count: matchedCommunities.length },
    { id: "events",      label: "Events",       count: matchedEvents.length      },
    { id: "notes",       label: "Notes",        count: matchedNotes.length       },
    { id: "posts",       label: "Posts",        count: matchedPosts.length       },
  ];

  return (
    <AppShell>
      <div className="w-full max-w-5xl mx-auto">

        {/* ── Header ─────────────────────────────── */}
        <div className="mb-5">
          <h1 className="text-2xl font-extrabold text-text-primary tracking-tight">
            Search Results
          </h1>
          <p className="text-sm text-text-muted mt-0.5">
            <span className="font-semibold text-text-primary">{total}</span> result{total !== 1 ? "s" : ""} for{" "}
            <span className="font-semibold text-brand">"{query}"</span>
          </p>
        </div>

        <div className="flex gap-5">
          {/* ── Left filter sidebar ──────────────── */}
          <FilterSidebar filters={filters} setFilters={setFilters} counts={counts} />

          {/* ── Main results panel ───────────────── */}
          <div className="flex-1 min-w-0">
            <Tabs.Root value={activeTab} onValueChange={setActiveTab}>

              {/* Tab bar + sort control */}
              <div className="flex items-center justify-between mb-4 gap-3 flex-wrap">
                <Tabs.List className="flex items-center gap-1 bg-surface-subtle rounded-2xl p-1">
                  {TAB_DEFS.map(({ id, label, count }) => (
                    <Tabs.Trigger key={id} value={id}
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold
                        transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50
                        data-[state=active]:bg-white data-[state=active]:text-brand data-[state=active]:shadow-card
                        data-[state=inactive]:text-text-secondary data-[state=inactive]:hover:text-text-primary">
                      {label}
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full
                        ${activeTab === id ? "bg-brand text-white" : "bg-border text-text-muted"}`}>
                        {count}
                      </span>
                    </Tabs.Trigger>
                  ))}
                </Tabs.List>

                {/* Sort dropdown */}
                <SelectBox
                  value={sort}
                  onValueChange={setSort}
                  options={SORT_OPTIONS}
                  placeholder="Sort by…"
                />
              </div>

              {/* ── All Results ─────────────────── */}
              <Tabs.Content value="all" className="flex flex-col gap-6">
                {total === 0 && <Empty query={query} category="all" />}
                {matchedCommunities.length > 0 && (
                  <section>
                    <p className="text-xs font-bold text-text-muted uppercase tracking-wider mb-3 flex items-center gap-2">
                      <span className="h-4 w-0.5 bg-brand rounded-full inline-block" />Communities
                    </p>
                    <div className="flex flex-col gap-2">
                      {matchedCommunities.slice(0, 3).map(c => (
                        <CommunityResult key={c.id} community={c} query={query} onClick={() => goToCommunity(c)} />
                      ))}
                      {matchedCommunities.length > 3 && (
                        <button onClick={() => setActiveTab("communities")}
                          className="text-xs text-brand font-semibold hover:underline text-left px-1">
                          +{matchedCommunities.length - 3} more communities →
                        </button>
                      )}
                    </div>
                  </section>
                )}
                {matchedEvents.length > 0 && (
                  <section>
                    <p className="text-xs font-bold text-text-muted uppercase tracking-wider mb-3 flex items-center gap-2">
                      <span className="h-4 w-0.5 bg-brand rounded-full inline-block" />Events
                    </p>
                    <div className="flex flex-col gap-2">
                      {matchedEvents.slice(0, 3).map(e => (
                        <EventResult key={e.id} event={e} query={query} onOpen={() => setModalEvent(e)} />
                      ))}
                      {matchedEvents.length > 3 && (
                        <button onClick={() => setActiveTab("events")}
                          className="text-xs text-brand font-semibold hover:underline text-left px-1">
                          +{matchedEvents.length - 3} more events →
                        </button>
                      )}
                    </div>
                  </section>
                )}
                {matchedNotes.length > 0 && (
                  <section>
                    <p className="text-xs font-bold text-text-muted uppercase tracking-wider mb-3 flex items-center gap-2">
                      <span className="h-4 w-0.5 bg-brand rounded-full inline-block" />Notes
                    </p>
                    <div className="flex flex-col gap-2">
                      {matchedNotes.slice(0, 3).map(n => (
                        <NoteResult key={n.id} note={n} query={query} />
                      ))}
                      {matchedNotes.length > 3 && (
                        <button onClick={() => setActiveTab("notes")}
                          className="text-xs text-brand font-semibold hover:underline text-left px-1">
                          +{matchedNotes.length - 3} more notes →
                        </button>
                      )}
                    </div>
                  </section>
                )}
                {matchedPosts.length > 0 && (
                  <section>
                    <p className="text-xs font-bold text-text-muted uppercase tracking-wider mb-3 flex items-center gap-2">
                      <span className="h-4 w-0.5 bg-brand rounded-full inline-block" />Posts
                    </p>
                    <div className="flex flex-col gap-2">
                      {matchedPosts.slice(0, 3).map(p => (
                        <PostResult key={p.id} post={p} query={query} />
                      ))}
                      {matchedPosts.length > 3 && (
                        <button onClick={() => setActiveTab("posts")}
                          className="text-xs text-brand font-semibold hover:underline text-left px-1">
                          +{matchedPosts.length - 3} more posts →
                        </button>
                      )}
                    </div>
                  </section>
                )}
              </Tabs.Content>

              {/* ── Communities tab ─────────────── */}
              <Tabs.Content value="communities" className="flex flex-col gap-2">
                {matchedCommunities.length === 0
                  ? <Empty query={query} category="communities" />
                  : matchedCommunities.map(c => (
                    <CommunityResult key={c.id} community={c} query={query} onClick={() => goToCommunity(c)} />
                  ))
                }
              </Tabs.Content>

              {/* ── Events tab ──────────────────── */}
              <Tabs.Content value="events" className="flex flex-col gap-2">
                {matchedEvents.length === 0
                  ? <Empty query={query} category="events" />
                  : matchedEvents.map(e => (
                    <EventResult key={e.id} event={e} query={query} onOpen={() => setModalEvent(e)} />
                  ))
                }
              </Tabs.Content>

              {/* ── Notes tab ───────────────────── */}
              <Tabs.Content value="notes" className="flex flex-col gap-2">
                {matchedNotes.length === 0
                  ? <Empty query={query} category="notes" />
                  : matchedNotes.map(n => (
                    <NoteResult key={n.id} note={n} query={query} />
                  ))
                }
              </Tabs.Content>

              {/* ── Posts tab ───────────────────── */}
              <Tabs.Content value="posts" className="flex flex-col gap-2">
                {matchedPosts.length === 0
                  ? <Empty query={query} category="posts" />
                  : matchedPosts.map(p => (
                    <PostResult key={p.id} post={p} query={query} />
                  ))
                }
              </Tabs.Content>

            </Tabs.Root>
          </div>
        </div>
      </div>

      {/* ── Event detail modal (opened from event result clicks) ── */}
      {modalEvent && (
        <EventDetailModal
          event={modalEvent}
          open={!!modalEvent}
          onClose={() => setModalEvent(null)}
        />
      )}
    </AppShell>
  );
}
