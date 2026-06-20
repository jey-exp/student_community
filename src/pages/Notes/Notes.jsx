import React, { useState } from "react";
import { HiMagnifyingGlass, HiDocumentText } from "react-icons/hi2";
import AppShell from "../../components/layout/AppShell";
import NoteCard from "../../components/Notes/NoteCard";
import Input from "../../components/ui/Input";
import { useApp } from "../../context/AppContext";

const DEPTS = ["All", "CSE", "IT", "ALL"];

export default function Notes() {
  const { notes } = useApp();
  const [search, setSearch] = useState("");
  const [dept,   setDept]   = useState("All");

  const filtered = notes.filter(n => {
    const matchSearch =
      n.subjectName.toLowerCase().includes(search.toLowerCase()) ||
      n.subjectCode.toLowerCase().includes(search.toLowerCase());
    const matchDept = dept === "All" || n.department === dept;
    return matchSearch && matchDept;
  });

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto w-full">
        {/* Page header */}
        <div className="mb-5">
          <h1 className="text-xl font-bold text-text-primary mb-1">Notes</h1>
          <p className="text-sm text-text-muted">
            Study materials shared by your peers — download any time.
          </p>
        </div>

        {/* Search + filter */}
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <div className="flex-1 min-w-[200px]">
            <Input
              icon={<HiMagnifyingGlass className="h-4 w-4" />}
              placeholder="Search by subject or code…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            {DEPTS.map(d => (
              <button
                key={d}
                onClick={() => setDept(d)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors
                  ${dept === d
                    ? "bg-brand text-white shadow-green"
                    : "bg-white border border-border text-text-secondary hover:border-brand hover:text-brand"
                  }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Notes list */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <HiDocumentText className="h-12 w-12 text-text-muted mb-3" />
            <p className="text-sm font-semibold text-text-secondary">No notes found</p>
            <p className="text-xs text-text-muted mt-1">Try a different search or department</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {filtered.map(note => (
              <NoteCard key={note.id} note={note} />
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
