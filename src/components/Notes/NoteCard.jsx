import React from "react";
import {
  HiDocumentArrowDown,
  HiBookOpen,
  HiAcademicCap,
  HiUser,
} from "react-icons/hi2";
import Card from "../ui/Card";
import Button from "../ui/Button";

export default function NoteCard({ note }) {
  return (
    <Card className="flex items-center gap-4 p-4">
      {/* File icon */}
      <div className="h-12 w-12 rounded-xl bg-brand-lighter flex items-center justify-center shrink-0">
        <HiDocumentArrowDown className="h-6 w-6 text-brand" />
      </div>

      {/* Meta */}
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-bold text-text-primary truncate leading-tight">
          {note.subjectName}
        </h4>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 mt-1">
          <span className="flex items-center gap-1 text-xs text-text-muted">
            <HiBookOpen className="h-3 w-3" /> {note.subjectCode}
          </span>
          <span className="flex items-center gap-1 text-xs text-text-muted">
            <HiAcademicCap className="h-3 w-3" /> {note.department} · Sem {note.semester}
          </span>
          <span className="flex items-center gap-1 text-xs text-text-muted">
            <HiUser className="h-3 w-3" /> {note.uploadedBy}
          </span>
        </div>
      </div>

      {/* Badges + Download */}
      <div className="flex items-center gap-2 shrink-0">
        <span className="text-[10px] font-bold uppercase bg-surface-subtle text-text-secondary px-2 py-0.5 rounded-lg">
          {note.fileType}
        </span>
        <Button
          variant="brand"
          size="sm"
          onClick={() => window.open(note.downloadUrl, "_blank")}
        >
          <HiDocumentArrowDown className="h-4 w-4" />
          Download
        </Button>
      </div>
    </Card>
  );
}
