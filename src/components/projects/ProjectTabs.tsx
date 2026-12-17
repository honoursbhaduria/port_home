"use client";
import React from "react";
import { Layers } from "lucide-react";
import ChipHighlight, { usePrevious } from "@/components/ChipHighlight";
import { useMinWidth } from "@/hooks/useMinWidth";
import { projectCounts } from "@/data/projects";

export type ProjectTabType = "all" | "major" | "minor" | "users" | "games" | "ai" | "fullstack";

export const projectTabIds: ProjectTabType[] = ["all", "major", "minor", "users", "games", "ai", "fullstack"];

interface ProjectTabsProps {
  activeTab: ProjectTabType;
  setActiveTab: (tab: ProjectTabType) => void;
}

type TabItem = {
  id: ProjectTabType;
  label: string;
  count: number;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
  color?: string;
  activeColor?: string;
};

export default function ProjectTabs({
  activeTab,
  setActiveTab,
}: ProjectTabsProps) {
  const previousTab = usePrevious(activeTab);
  const isWide = useMinWidth(640);
  const tabs: TabItem[] = [
    {
      id: "all",
      label: "All",
      count: projectCounts.total,
      icon: Layers,
      color: "text-zinc-400",
      activeColor: "text-zinc-950",
    },
    {
      id: "major",
      label: "Major",
      count: projectCounts.major,
    },
    {
      id: "minor",
      label: "Minor",
      count: projectCounts.minor,
    },
    {
      id: "users",
      label: "Real users",
      count: projectCounts.users,
    },
    {
      id: "games",
      label: "Games",
      count: projectCounts.games,
    },
    {
      id: "ai",
      label: "AI & Agents",
      count: projectCounts.ai,
    },
    {
      id: "fullstack",
      label: "Full Stack",
      count: projectCounts.fullstack,
    },
  ];

  // Phones: "All" fills the first row, then rows of three. From sm up: one row.
  const rowOf = (id: ProjectTabType) => {
    const index = tabs.findIndex((tab) => tab.id === id);
    return index <= 0 ? 0 : 1 + Math.floor((index - 1) / 3);
  };
  const slide = isWide || rowOf(previousTab) === rowOf(activeTab);

  return (
    <div className="w-full">
      {/* Phones: a 3-column grid ("All" across the top). From sm up: one row. */}
      <div className="no-scrollbar relative grid grid-cols-3 gap-2 sm:flex sm:flex-nowrap sm:items-center sm:gap-1.5 sm:overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative min-w-0 justify-center px-1.5 sm:px-3 py-2 rounded-xl text-xs lg:text-sm font-medium flex items-center gap-1.5 transition-colors duration-250 cursor-pointer shrink-0 whitespace-nowrap ${tab.id === "all" ? "col-span-3" : ""} ${
                isActive
                  ? "text-zinc-950 font-semibold border border-transparent"
                  : "bg-zinc-900/60 hover:bg-zinc-800/80 text-zinc-400 hover:text-zinc-200 border border-zinc-800/80"
              }`}
              style={{
                zIndex: isActive ? 20 : 1,
              }}
            >
              {isActive && (
                <ChipHighlight
                  layoutId="activeProjectTabIndicator"
                  slide={slide}
                  className="pointer-events-none absolute inset-0 z-0 rounded-xl bg-white shadow-[0_2px_14px_rgba(255,255,255,0.2),0_1px_3px_rgba(0,0,0,0.3)]"
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                {Icon && (
                  <Icon
                    size={14}
                    className={`shrink-0 transition-colors duration-250 ${
                      isActive ? tab.activeColor : tab.color
                    }`}
                  />
                )}
                <span className="whitespace-nowrap">{tab.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold shrink-0 transition-colors duration-250 ${
                    isActive
                      ? "bg-zinc-200 text-zinc-900"
                      : "bg-zinc-800 text-zinc-400"
                  }`}
                >
                  {tab.count}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
