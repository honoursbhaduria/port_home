"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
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
  const chipRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});
  const active = categories.find((category) => category.id === activeId) ?? categories[0];
  // Featured always shows all of its picks; other categories link out past the limit.
  const shown = active.id === "featured" ? active.projects : active.projects.slice(0, INLINE_LIMIT);
  const hidden = active.projects.length - shown.length;

  function select(id: string) {
    setActiveId(id);
    // On a phone the chip row scrolls sideways: bring the chosen chip to the middle.
    chipRefs.current[id]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Project categories"
        className="no-scrollbar -mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
      >
        {categories.map((category) => {
          const isActive = category.id === activeId;
          const count = category.projects.length;
          return (
            <button
              key={category.id}
              ref={(element) => {
                chipRefs.current[category.id] = element;
              }}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => select(category.id)}
              className={`relative inline-flex shrink-0 snap-start items-center gap-2 whitespace-nowrap rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                isActive
                  ? "border-transparent text-zinc-950"
                  : "border-zinc-800 bg-zinc-900/60 text-zinc-300 hover:border-zinc-600 hover:text-white"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="homeProjectChip"
                  className="absolute inset-0 rounded-xl bg-white"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative">{category.label}</span>
              <span
                className={`relative rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                  isActive ? "bg-zinc-200 text-zinc-900" : "bg-zinc-800 text-zinc-400"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
        <Link
          href="/projects"
          className="inline-flex shrink-0 snap-start items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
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
