import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { ToggleGroup, ToggleGroupItem } from "../../components/ui/ToggleGroup";
import IllustrationOnboarding from "../../components/ui/IllustrationOnboarding";
import {Start_3d} from "../../assets"

/* ─── Community data for the tag cloud ────────────────────────────────────── */
const ALL_COMMUNITIES = [
  { id: "c1",  name: "New to campusji" },
  { id: "c2",  name: "App Dev"         },
  { id: "c3",  name: "Ui/Ux"           },
  { id: "c4",  name: "Full stack"      },
  { id: "c5",  name: "Back-end"        },
  { id: "c6",  name: "Design"          },
  { id: "c7",  name: "Discussion"      },
  { id: "c8",  name: "Front-end"       },
  { id: "c9",  name: "Cyber-security"  },
  { id: "c10", name: "Cloud"           },
  { id: "c11", name: "AR/VR"           },
  { id: "c12", name: "Data science"    },
  { id: "c13", name: "Power Bi"        },
  { id: "c14", name: "Machine learning"},
  { id: "c15", name: "Figma"           },
];

export default function SelectCommunity() {
  const navigate = useNavigate();
  const { completeOnboarding } = useApp();

  const [search,   setSearch]   = useState("");
  const [selected, setSelected] = useState(["c1"]); // "New to campusji" pre-selected = black chip

  const visible = ALL_COMMUNITIES.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleFinish = () => {
    completeOnboarding(selected);
    navigate("/");
  };

  return (
    <div className="min-h-screen flex overflow-hidden" style={{ backgroundColor: "#19C319" }}>

      {/* ════════════════════════════════════════════
          LEFT — green stripe + verified illustration
      ════════════════════════════════════════════ */}
      <div className="hidden lg:flex w-[28%] shrink-0 flex-col items-center justify-end pb-10 relative">
        <div className="absolute bottom-0 left-6 flex gap-2 pb-6">
          <div className="w-1 h-28 rounded-full bg-white/30" />
          <div className="w-1 h-20 rounded-full bg-white/20" />
        </div>
        {/* <IllustrationOnboarding className="w-60 drop-shadow-2xl" /> */}
      </div>

      {/* ════════════════════════════════════════════
          RIGHT — white panel with community picker
      ════════════════════════════════════════════ */}
      <div
        className="flex-1 flex flex-col items-center justify-center bg-white relative"
        style={{ borderRadius: "3rem 0 0 3rem" }}
      >
        <div className="w-full max-w-xl px-8 py-6">

          {/* ── Search row ──────────────────────────── */}
          <div className="flex items-center gap-3 mb-6">
            <input
              type="text"
              placeholder="Search For communities"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="flex-1 rounded-3xl border border-brand px-6 py-3.5 text-sm
                placeholder:text-gray-400 outline-none bg-white
                focus:ring-2 focus:ring-brand/25 transition-all"
            />
            <button
              type="button"
              onClick={() => {/* search is live */}}
              className="rounded-3xl bg-brand text-white font-semibold px-7 py-3.5 text-sm
                hover:bg-brand-dark active:bg-brand-darker transition-colors
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50
                whitespace-nowrap"
            >
              Search
            </button>
          </div>

          {/* ── Label ───────────────────────────────── */}
          <p className="text-sm font-semibold text-gray-700 mb-3">
            Top Communities
          </p>

          {/* ── Tag cloud — Radix-style ToggleGroup ─── */}
          <ToggleGroup
            type="multiple"
            value={selected}
            onValueChange={setSelected}
            className="mb-8"
          >
            {visible.map((c, idx) => {
              const isOn = selected.includes(c.id);
              /* First item (or the one that matches "New to campusji") renders
                 as the dark/black "featured" chip, matching the screenshot.    */
              const isFeatured = c.id === "c1";

              return (
                <ToggleGroupItem
                  key={c.id}
                  value={c.id}
                  className={`
                    px-4 py-2 rounded-full text-sm font-medium transition-all
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50
                    ${isOn
                      ? isFeatured
                        /* Selected "featured" → solid black (matches screenshot) */
                        ? "bg-gray-900 text-white border border-gray-900"
                        /* Selected others → vibrant green */
                        : "bg-brand text-white border border-brand shadow-green"
                      /* Unselected → gray outlined pill */
                      : "bg-gray-200 text-gray-700 border border-gray-200 hover:border-gray-400"
                    }
                  `}
                >
                  {c.name}
                </ToggleGroupItem>
              );
            })}
          </ToggleGroup>

          {/* ── Finish button ────────────────────────── */}
          <button
            type="button"
            onClick={handleFinish}
            disabled={selected.length === 0}
            className="w-full flex items-center justify-center gap-3
              rounded-xl bg-brand text-white font-semibold text-base py-3.5
              hover:bg-brand-dark active:bg-brand-darker transition-colors
              disabled:opacity-50 disabled:cursor-not-allowed
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50"
          >
            Finish
            {/* Right arrow SVG — matches screenshot arrow style */}
            <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5" aria-hidden="true">
              <path fillRule="evenodd"
                d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                clipRule="evenodd"
              />
            </svg>
          </button>

          {selected.length > 0 && (
            <p className="text-center text-xs text-gray-400 mt-2">
              {selected.length} {selected.length === 1 ? "community" : "communities"} selected
            </p>
          )}
        </div>

        {/* Bottom tagline */}
        <p className="absolute bottom-6 text-sm text-gray-400 text-center px-4">
          Be a part of your favorite community in just one click
        </p>
      </div>
      <div className="fixed left-1/3 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50">
              <img src={Start_3d}/>
      </div>
    </div>
  );
}
