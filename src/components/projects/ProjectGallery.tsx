"use client";

import { useCallback } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import ProjectTabs, { ProjectTabType, projectTabIds } from "./ProjectTabs";
import MajorProjectsSection from "@/sections/projects/MajorProjectsSection";
import MinorProjectsSection from "@/sections/projects/MinorProjectsSection";
import UsersProjectsSection from "@/sections/projects/UsersProjectsSection";
import GamesProjectsSection from "@/sections/projects/GamesProjectsSection";
import TaggedProjectsSection from "@/sections/projects/TaggedProjectsSection";
import { aiProjects, fullstackProjects } from "@/data/projects";

export default function ProjectGallery() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  // The selected category lives in the URL (/projects?category=ai) so links from the homepage open it directly.
  const requested = searchParams.get("category") as ProjectTabType | null;
  const activeTab: ProjectTabType = requested && projectTabIds.includes(requested) ? requested : "all";

  const setActiveTab = useCallback(
    (tab: ProjectTabType) => {
      const query = tab === "all" ? "" : `?category=${tab}`;
      router.replace(`${pathname}${query}`, { scroll: false });
    },
    [pathname, router],
  );

  return (
    <div className="space-y-8">
      <ProjectTabs activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="space-y-10 sm:space-y-14">
        {(activeTab === "all" || activeTab === "major") && <MajorProjectsSection />}
        {(activeTab === "all" || activeTab === "minor") && <MinorProjectsSection isSingleTab />}
        {(activeTab === "all" || activeTab === "users") && <UsersProjectsSection />}
        {(activeTab === "all" || activeTab === "games") && <GamesProjectsSection />}
        {activeTab === "ai" && (
          <TaggedProjectsSection
            id="ai-projects"
            title="AI & Agents"
            description="LLM agents, RAG pipelines, voice AI and ML models, shipped as working products."
            projects={aiProjects}
            badgeClassName="bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/20"
          />
        )}
        {activeTab === "fullstack" && (
          <TaggedProjectsSection
            id="fullstack-projects"
            title="Full Stack & Backend"
            description="APIs, databases, queues, payments and realtime systems, from schema to UI."
            projects={fullstackProjects}
            badgeClassName="bg-sky-500/10 text-sky-400 border-sky-500/20"
          />
        )}
      </div>
    </div>
  );
}
