import React from "react";
import AppShell from "../../components/layout/AppShell";
import CommunityBanner from "../../components/Community/CommunityBanner";
import PostFeed from "../../components/Post/PostFeed";
import { useApp } from "../../context/AppContext";
import { HiXMark } from "react-icons/hi2";

export default function Home() {
  const { communityFilter, setCommunityFilter, communities } = useApp();

  const filteredCommunity = communityFilter
    ? communities.find(c => c.id === communityFilter)
    : null;

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto w-full">

        {/* Active community filter banner */}
        {filteredCommunity && (
          <div className="flex items-center justify-between mb-4 px-4 py-2.5
            bg-brand-lighter border border-brand/30 rounded-2xl">
            <p className="text-sm font-semibold text-brand">
              <span className="mr-1">{filteredCommunity.icon}</span>
              Showing posts from <span className="font-bold">{filteredCommunity.name}</span>
            </p>
            <button
              onClick={() => setCommunityFilter(null)}
              className="flex items-center gap-1 text-xs text-brand hover:text-brand-darker
                font-semibold focus-visible:outline-none"
            >
              <HiXMark className="h-3.5 w-3.5" />
              Show all
            </button>
          </div>
        )}

        <CommunityBanner />
        <PostFeed communityFilter={communityFilter} />
      </div>
    </AppShell>
  );
}
