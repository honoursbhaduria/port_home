"use client";
import React from "react";
import { Layers } from "lucide-react";
import { motion } from "framer-motion";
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
  const tabRefs = React.useRef<Partial<Record<ProjectTabType, HTMLButtonElement | null>>>({});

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
      label: "With Users",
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

  // Keep the chosen pill in view when the row scrolls sideways on a phone.
  React.useEffect(() => {
    tabRefs.current[activeTab]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [activeTab]);

  return (
    <div className="w-full">
      {/* One row of pills; on phones it scrolls sideways */}
      <div className="no-scrollbar relative -mx-5 flex snap-x flex-nowrap items-center gap-1.5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              ref={(element) => {
                tabRefs.current[tab.id] = element;
              }}
              onClick={() => setActiveTab(tab.id)}
              className={`relative snap-start px-3 py-2 rounded-xl text-xs lg:text-sm font-medium flex items-center gap-1.5 transition-colors duration-250 cursor-pointer shrink-0 whitespace-nowrap ${
                isActive
                  ? "text-zinc-950 font-semibold border border-transparent"
                  : "bg-zinc-900/60 hover:bg-zinc-800/80 text-zinc-400 hover:text-zinc-200 border border-zinc-800/80"
              }`}
              style={{
                zIndex: isActive ? 20 : 1,
              }}
            >
              {isActive && (
                <motion.div
                  layoutId="activeProjectTabIndicator"
                  className="absolute inset-0 bg-white rounded-xl shadow-[0_2px_14px_rgba(255,255,255,0.2),0_1px_3px_rgba(0,0,0,0.3)] pointer-events-none"
                  style={{ zIndex: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 350,
                    damping: 28,
                    mass: 0.8,
                  }}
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
