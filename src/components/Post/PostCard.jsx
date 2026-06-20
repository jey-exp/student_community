import React, { useState } from "react";
import {
  HiHeart,
  HiOutlineHeart,
  HiBookmark,
  HiOutlineBookmark,
  HiShare,
  HiEllipsisHorizontal,
  HiChatBubbleOvalLeft,
} from "react-icons/hi2";
import Avatar from "../ui/Avatar";
import Card from "../ui/Card";
import { useApp } from "../../context/AppContext";

function timeAgo(isoString) {
  const diff = (Date.now() - new Date(isoString)) / 1000;
  if (diff < 60)   return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400)return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export default function PostCard({ post }) {
  const { toggleLike, toggleSave } = useApp();
  const [expanded, setExpanded] = useState(false);

  const LIMIT = 180;
  const needsTruncation = post.content.length > LIMIT;
  const displayText = expanded || !needsTruncation
    ? post.content
    : post.content.slice(0, LIMIT) + "…";

  return (
    <Card className="overflow-hidden">
      {/* ── Header ──────────────────────────────────── */}
      <div className="flex items-start justify-between px-4 pt-4 pb-3">
        <div className="flex items-center gap-3">
          <Avatar
            src={post.author.avatarUrl}
            fallback={post.author.name}
            size="md"
          />
          <div>
            <p className="text-sm font-semibold text-text-primary leading-tight">
              {post.author.name}
            </p>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[11px] bg-brand-lighter text-brand font-semibold px-2 py-0.5 rounded-full">
                {post.communityName}
              </span>
              <span className="text-[11px] text-text-muted">
                {timeAgo(post.timestamp)}
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => toggleSave(post.id)}
            className="p-1.5 rounded-lg hover:bg-surface-subtle transition-colors"
            aria-label={post.savedByMe ? "Unsave" : "Save"}
          >
            {post.savedByMe
              ? <HiBookmark className="h-5 w-5 text-brand" />
              : <HiOutlineBookmark className="h-5 w-5 text-text-muted" />
            }
          </button>
          <button className="p-1.5 rounded-lg hover:bg-surface-subtle transition-colors text-text-muted">
            <HiEllipsisHorizontal className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* ── Content ─────────────────────────────────── */}
      <div className="px-4 pb-3">
        <p className="text-sm text-text-primary leading-relaxed">
          {displayText}
        </p>
        {needsTruncation && (
          <button
            onClick={() => setExpanded(v => !v)}
            className="text-xs text-brand font-semibold mt-1 hover:underline"
          >
            {expanded ? "Show less" : "Read more"}
          </button>
        )}
      </div>

      {/* ── Image ───────────────────────────────────── */}
      {post.imageUrl && (
        <div className="px-4 pb-3">
          <img
            src={post.imageUrl}
            alt="post media"
            className="w-full rounded-xl object-cover max-h-72"
            loading="lazy"
          />
        </div>
      )}

      {/* ── Divider ─────────────────────────────────── */}
      <div className="h-px bg-border mx-4" />

      {/* ── Actions ─────────────────────────────────── */}
      <div className="flex items-center gap-1 px-3 py-2.5">
        <button
          onClick={() => toggleLike(post.id)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium transition-colors
            ${post.likedByMe
              ? "text-red-500 bg-red-50 hover:bg-red-100"
              : "text-text-secondary hover:bg-surface-subtle"
            }`}
        >
          {post.likedByMe
            ? <HiHeart className="h-4 w-4" />
            : <HiOutlineHeart className="h-4 w-4" />
          }
          <span>{post.likesCount}</span>
        </button>

        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium text-text-secondary hover:bg-surface-subtle transition-colors">
          <HiChatBubbleOvalLeft className="h-4 w-4" />
          <span>Comment</span>
        </button>

        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium text-text-secondary hover:bg-surface-subtle transition-colors ml-auto">
          <HiShare className="h-4 w-4" />
          <span>Share</span>
        </button>
      </div>
    </Card>
  );
}
