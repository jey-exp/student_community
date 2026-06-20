import React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  HiMapPin,
  HiCalendarDays,
  HiClock,
  HiCheckCircle,
  HiXMark,
  HiCurrencyRupee,
  HiUserGroup,
  HiArrowTopRightOnSquare,
  HiTicket,
} from "react-icons/hi2";
import { FaInstagram, FaGlobe, FaTwitter } from "react-icons/fa";
import { useApp } from "../../context/AppContext";

// ─── helpers ─────────────────────────────────────────────────────────────────

function fmtDate(isoDate) {
  return new Date(isoDate).toLocaleDateString("en-IN", {
    day: "numeric", month: "long", year: "numeric",
  });
}

function isFree(fee) {
  return fee.toLowerCase().includes("free");
}

// ─── Enrollment status badge ──────────────────────────────────────────────────
function EnrolledBadge() {
  return (
    <span className="inline-flex items-center gap-1 text-[10px] font-bold
      text-brand bg-brand-lighter px-2.5 py-1 rounded-full border border-brand/30">
      <HiCheckCircle className="h-3 w-3" />
      Enrolled
    </span>
  );
}

// ─── Social icon map ──────────────────────────────────────────────────────────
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
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`flex items-center gap-1.5 text-text-secondary text-xs font-medium
        transition-colors px-3 py-1.5 rounded-lg border border-border
        hover:border-transparent hover:bg-surface-subtle ${color}`}
    >
      <Icon className="h-4 w-4" />
      {label}
      <HiArrowTopRightOnSquare className="h-3 w-3 opacity-60" />
    </a>
  );
}

// ─── Meta row used inside the modal ──────────────────────────────────────────
function MetaRow({ icon: Icon, label, value, highlight = false }) {
  return (
    <div className="flex items-start gap-3 py-3 border-b border-border last:border-0">
      <div className="h-8 w-8 rounded-lg bg-brand-lighter flex items-center justify-center shrink-0">
        <Icon className="h-4 w-4 text-brand" />
      </div>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold text-text-muted uppercase tracking-wide leading-none mb-0.5">
          {label}
        </p>
        <p className={`text-sm font-medium leading-snug ${highlight ? "text-brand font-bold" : "text-text-primary"}`}>
          {value}
        </p>
      </div>
    </div>
  );
}

// ─── Full event modal ─────────────────────────────────────────────────────────
function EventModal({ event, onClose }) {
  const { toggleEnroll } = useApp();

  return (
    <Dialog.Portal>
      {/* ── Overlay ───────────────────────────────── */}
      <Dialog.Overlay
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm
          data-[state=open]:animate-overlayShow
          data-[state=closed]:animate-overlayHide"
      />

      {/* ── Content box ───────────────────────────── */}
      <Dialog.Content
        className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          w-[min(92vw,560px)] max-h-[88vh] overflow-y-auto
          bg-white rounded-3xl shadow-dialog focus:outline-none
          data-[state=open]:animate-contentShow
          data-[state=closed]:animate-contentHide"
        onInteractOutside={onClose}
        onEscapeKeyDown={onClose}
      >
        {/* ── Banner image ────────────────────────── */}
        <div className="relative h-52 w-full overflow-hidden rounded-t-3xl bg-gray-100">
          <img
            src={event.posterUrl}
            alt={event.title}
            className="w-full h-full object-cover"
          />
          {/* gradient scrim so title is readable */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          {/* Close button — top-right corner */}
          <Dialog.Close asChild>
            <button
              onClick={onClose}
              className="absolute top-3 right-3 h-8 w-8 rounded-full
                bg-white/20 hover:bg-white/40 backdrop-blur-sm
                flex items-center justify-center transition-colors
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Close"
            >
              <HiXMark className="h-4 w-4 text-white" />
            </button>
          </Dialog.Close>

          {/* Title + enrolled badge over banner */}
          <div className="absolute bottom-0 left-0 right-0 px-5 pb-4">
            <div className="flex items-end justify-between gap-3">
              <Dialog.Title className="text-xl font-extrabold text-white leading-tight">
                {event.title}
              </Dialog.Title>
              {event.enrolledByMe && <EnrolledBadge />}
            </div>
          </div>
        </div>

        {/* ── Body ────────────────────────────────── */}
        <div className="px-5 py-4">

          {/* ── Meta grid ─────────────────────────── */}
          <div className="rounded-2xl border border-border overflow-hidden mb-4">
            <MetaRow icon={HiCalendarDays} label="Dates"        value={event.dates} />
            <MetaRow icon={HiMapPin}       label="Location"     value={event.location} />
            <MetaRow
              icon={HiCurrencyRupee}
              label="Entry Fee"
              value={event.entryFee}
              highlight={isFree(event.entryFee)}
            />
            <MetaRow icon={HiClock}        label="Last Date to Apply" value={fmtDate(event.lastDateToApply)} />
            <MetaRow icon={HiUserGroup}    label="Eligibility"  value={event.eligibility} />
          </div>

          {/* ── Social links ──────────────────────── */}
          {event.socialLinks && Object.keys(event.socialLinks).length > 0 && (
            <div className="mb-5">
              <p className="text-[11px] font-bold text-text-muted uppercase tracking-wide mb-2">
                Links & Socials
              </p>
              <div className="flex flex-wrap gap-2">
                {Object.entries(event.socialLinks).map(([type, href]) => (
                  <SocialLink key={type} type={type} href={href} />
                ))}
              </div>
            </div>
          )}

          {/* ── Action button ─────────────────────── */}
          <button
            onClick={() => toggleEnroll(event.id)}
            className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl
              font-bold text-sm transition-all focus-visible:outline-none
              focus-visible:ring-2 focus-visible:ring-brand/50
              ${event.enrolledByMe
                ? "bg-surface-subtle text-text-secondary border border-border hover:border-red-300 hover:text-red-500 hover:bg-red-50"
                : "bg-brand text-white hover:bg-brand-dark shadow-green active:bg-brand-darker"
              }`}
          >
            {event.enrolledByMe ? (
              <>
                <HiXMark className="h-4 w-4" />
                Withdraw Enrollment
              </>
            ) : (
              <>
                <HiTicket className="h-4 w-4" />
                Enroll Now
              </>
            )}
          </button>

          {event.enrolledByMe && (
            <p className="text-center text-[11px] text-brand font-medium mt-2">
              ✓ You're enrolled — check the sidebar for event details
            </p>
          )}
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  );
}

// ─── Grid card (summary view) ─────────────────────────────────────────────────
export default function EventCard({ event }) {
  const [open, setOpen] = React.useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>

      {/* ── Card trigger ────────────────────────── */}
      <Dialog.Trigger asChild>
        <article
          role="button"
          tabIndex={0}
          onKeyDown={e => e.key === "Enter" && setOpen(true)}
          className="group bg-white rounded-2xl border border-border shadow-card
            overflow-hidden cursor-pointer transition-all duration-200
            hover:shadow-panel hover:-translate-y-0.5 hover:border-brand/30
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50"
        >
          {/* Poster image */}
          <div className="relative h-44 overflow-hidden bg-gray-100">
            <img
              src={event.posterUrl}
              alt={event.title}
              className="w-full h-full object-cover transition-transform duration-300
                group-hover:scale-105"
              loading="lazy"
            />
            {/* Overlay scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            {/* Enrolled badge — top-right */}
            {event.enrolledByMe && (
              <div className="absolute top-2.5 right-2.5">
                <span className="flex items-center gap-1 text-[10px] font-bold
                  text-white bg-brand px-2.5 py-1 rounded-full shadow-green">
                  <HiCheckCircle className="h-3 w-3" />
                  Enrolled
                </span>
              </div>
            )}

            {/* Free badge — top-left */}
            {isFree(event.entryFee) && (
              <div className="absolute top-2.5 left-2.5">
                <span className="text-[10px] font-bold text-brand
                  bg-white px-2.5 py-1 rounded-full shadow-card">
                  Free
                </span>
              </div>
            )}

            {/* Title over image bottom */}
            <div className="absolute bottom-0 left-0 right-0 px-3 pb-3">
              <h3 className="text-sm font-bold text-white leading-tight line-clamp-2">
                {event.title}
              </h3>
            </div>
          </div>

          {/* Card body */}
          <div className="px-3 py-3 flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5 text-xs text-text-secondary">
              <HiCalendarDays className="h-3.5 w-3.5 text-brand shrink-0" />
              <span className="truncate">{event.dates}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-text-secondary">
              <HiMapPin className="h-3.5 w-3.5 text-brand shrink-0" />
              <span className="truncate">{event.location}</span>
            </div>
            <div className="flex items-center justify-between mt-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold
                text-text-secondary">
                <HiCurrencyRupee className="h-3.5 w-3.5 text-brand shrink-0" />
                <span>{event.entryFee}</span>
              </div>
              <span className="text-[10px] text-text-muted">
                Apply by {fmtDate(event.lastDateToApply)}
              </span>
            </div>
          </div>

          {/* Hover CTA strip */}
          <div className="px-3 pb-3">
            <div className="w-full py-2 rounded-xl bg-surface-subtle text-center
              text-xs font-semibold text-text-secondary
              group-hover:bg-brand group-hover:text-white transition-all duration-200">
              {event.enrolledByMe ? "View Details" : "View & Enroll →"}
            </div>
          </div>
        </article>
      </Dialog.Trigger>

      {/* ── Modal ───────────────────────────────── */}
      <EventModal event={event} onClose={() => setOpen(false)} />
    </Dialog.Root>
  );
}
