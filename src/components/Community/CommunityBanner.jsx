import React from "react";
import { HiUserGroup, HiCheckBadge } from "react-icons/hi2";
import Button from "../ui/Button";
import { useApp } from "../../context/AppContext";
import { Community_banner_img, Community_dp } from "../../assets";

export default function CommunityBanner() {
  const { communities, toggleJoin } = useApp();
  // Show the first joined community as "active"
  const active = communities.find(c => c.joined) || communities[0];

  return (
    <div className="bg-white rounded-2xl border border-border shadow-card overflow-hidden mb-4">
      {/* Cover image */}
      <div className="relative h-28 bg-gradient-to-r from-brand to-brand-dark overflow-hidden">
        <img
          src={Community_banner_img}
          alt="community banner"
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand/60 to-transparent" />
      </div>

      {/* Profile row */}
      <div className="px-4 pb-4">
        <div className="flex items-end justify-between -mt-7 mb-3">
          {/* Avatar */}
          <div className="relative">
            <img
              src={Community_dp}
              alt="community dp"
              className="h-14 w-14 rounded-2xl border-4 border-white object-cover shadow-md"
            />
            <span className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-brand flex items-center justify-center ring-2 ring-white">
              <HiCheckBadge className="h-3 w-3 text-white" />
            </span>
          </div>

          <Button
            variant={active?.joined ? "outline" : "brand"}
            size="sm"
            onClick={() => active && toggleJoin(active.id)}
            className="mt-8"
          >
            {active?.joined ? "Joined ✓" : "Join"}
          </Button>
        </div>

        <div className="flex items-center justify-between flex-wrap gap-2">
          <div>
            <h2 className="text-base font-bold text-text-primary leading-tight">
              {active?.name}
            </h2>
            <div className="flex items-center gap-1 text-text-muted text-xs mt-0.5">
              <HiUserGroup className="h-3.5 w-3.5" />
              <span>{active?.members?.toLocaleString()} members</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
