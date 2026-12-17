"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import ChipHighlight, { usePrevious } from "@/components/ChipHighlight";
import { useMinWidth } from "@/hooks/useMinWidth";
import type { ProjectType } from "@/types";
import {
  aiProjects,
  fullstackProjects,
  gamesProjects,
  majorProjects,
  minorProjects,
  projectCounts,
  usersProjects,
} from "@/data/projects";

/** How many projects a category shows on the home page before linking to the full list. */
const INLINE_LIMIT = 4;

type Category = {
  id: string;
  label: string;
  title: string;
  description: string;
  projects: ProjectType[];
};

export default function ProjectsShowcase({ featured }: { featured: ProjectType[] }) {
  const categories: Category[] = [
    {
      id: "featured",
      label: "Featured",
      title: "Featured Projects",
      description: "Flagship full-stack & AI platforms built and load-tested for production.",
      projects: featured,
    },
    {
      id: "ai",
      label: "AI & Agents",
      title: "AI & Agents",
      description: "LLM agents, guardrailed RAG, voice and computer vision.",
      projects: aiProjects,
    },
    {
      id: "fullstack",
      label: "Full Stack",
      title: "Full Stack & Backend",
      description: "Production backends, real-time systems and the apps on top.",
      projects: fullstackProjects,
    },
    {
      id: "users",
      label: "Real users",
      title: "With Real Users",
      description: "Shipped and used by real people every day.",
      projects: usersProjects,
    },
    {
      id: "games",
      label: "Games",
      title: "Games",
      description: "Real-time 3D browser games, built solo.",
      projects: gamesProjects,
    },
    {
      id: "major",
      label: "Major",
      title: "Major Projects",
      description: "The biggest builds, end to end.",
      projects: majorProjects,
    },
    {
      id: "minor",
      label: "Minor",
      title: "Minor Projects",
      description: "Focused tools, pipelines and experiments.",
      projects: minorProjects,
    },
  ];

  const [activeId, setActiveId] = React.useState("featured");
  const previousId = usePrevious(activeId);
  const isWide = useMinWidth(640);
  // Phones show the chips in a 3-column grid; from sm up they sit in one row.
  const rowOf = (id: string) => Math.floor(categories.findIndex((category) => category.id === id) / 3);
  const slide = isWide || rowOf(previousId) === rowOf(activeId);
  const active = categories.find((category) => category.id === activeId) ?? categories[0];
  // Featured always shows all of its picks; other categories link out past the limit.
  const shown = active.id === "featured" ? active.projects : active.projects.slice(0, INLINE_LIMIT);
  const hidden = active.projects.length - shown.length;


  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Project categories"
        className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap"
      >
        {categories.map((category) => {
          const isActive = category.id === activeId;
          const count = category.projects.length;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(category.id)}
              className={`relative inline-flex min-w-0 items-center justify-center gap-1 whitespace-nowrap rounded-xl border px-1.5 py-2 text-xs font-medium transition-colors duration-200 sm:shrink-0 sm:justify-start sm:gap-2 sm:px-3.5 sm:text-sm ${
                isActive
                  ? "border-transparent text-zinc-950"
                  : "border-zinc-800 bg-zinc-900/60 text-zinc-300 hover:border-zinc-600 hover:text-white"
              }`}
            >
              {isActive && (
                <ChipHighlight layoutId="homeProjectChip" slide={slide} className="absolute inset-0 rounded-xl bg-white" />
              )}
              <span className="relative truncate">{category.label}</span>
              <span
                className={`relative rounded-full text-[10px] font-bold sm:px-1.5 sm:py-0.5 ${
                  isActive ? "text-zinc-500 sm:bg-zinc-200 sm:text-zinc-900" : "text-zinc-500 sm:bg-zinc-800 sm:text-zinc-400"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
        <Link
          href="/projects"
          className="col-span-2 inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-dashed border-zinc-800 px-3 py-2 text-xs font-medium text-zinc-400 transition-colors hover:text-white sm:col-span-1 sm:border-0 sm:text-sm"
        >
          All {projectCounts.total} projects
          <ArrowRight size={14} />
        </Link>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={active.id}
          role="tabpanel"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-4"
        >
          <div className="flex flex-wrap items-start justify-between gap-2 border-b border-zinc-900/80 pb-2 sm:items-center">
            <div>
              <h4 className="text-lg font-bold text-zinc-100 sm:text-xl md:text-2xl">{active.title}</h4>
              <p className="mt-0.5 text-xs text-zinc-400 md:text-sm">{active.description}</p>
            </div>
            <span className="shrink-0 self-start rounded-full border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs font-semibold text-zinc-300 sm:self-auto">
              {active.projects.length} Projects
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {shown.map((project, index) => (
              <ProjectCard key={project.title} project={project} idx={index} />
            ))}
          </div>

          {hidden > 0 && (
            <Link
              href={`/projects?category=${active.id}`}
              className="flex items-center justify-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white"
            >
              See all {active.projects.length} {active.title.toLowerCase()}
              <ArrowRight size={15} />
            </Link>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
