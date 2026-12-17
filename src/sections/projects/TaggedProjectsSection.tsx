"use client";
import React from "react";
import ProjectCard from "@/components/ProjectCard";
import { ProjectType } from "@/types";

export default function TaggedProjectsSection({
  id,
  title,
  description,
  projects,
  badgeClassName,
}: {
  id: string;
  title: string;
  description: string;
  projects: ProjectType[];
  badgeClassName: string;
}) {
  return (
    <div id={id} className="space-y-4">
      <div className="flex items-start sm:items-center justify-between flex-wrap gap-2 pb-2 border-b border-zinc-900/80">
        <div>
          <h4 className="text-lg sm:text-xl md:text-2xl font-bold text-zinc-100">{title}</h4>
          <p className="text-xs md:text-sm text-zinc-400 mt-0.5">{description}</p>
        </div>
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border shrink-0 self-start sm:self-auto ${badgeClassName}`}>
          {projects.length} Projects
        </span>
      </div>
      <div className="grid grid-cols-1 gap-6">
        {projects.map((project, idx) => (
          <ProjectCard key={project.title} project={project} idx={idx} />
        ))}
      </div>
    </div>
  );
}
