import React from "react";
import PostCard from "./PostCard";
import { useApp } from "../../context/AppContext";
import { HiDocumentText } from "react-icons/hi2";

export default function PostFeed({ communityFilter = null }) {
  const { posts } = useApp();

  const visible = communityFilter
    ? posts.filter(p => p.communityId === communityFilter)
    : posts;

  if (visible.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <HiDocumentText className="h-12 w-12 text-border-strong mb-3" />
        <p className="text-sm font-bold text-text-secondary mb-1">No posts yet</p>
        <p className="text-xs text-text-muted">
          No posts in this community yet. Be the first to share something!
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {visible.map(post => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
