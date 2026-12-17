import Link from "next/link";
import SectionDivider from "@/components/SectionDivider";
import SectionHeading from "@/components/SectionHeading";
import SectionHeadingPill from "@/components/SectionHeadingPill";
import { FolderGit2 } from "lucide-react";
import MajorProjectsSection from "@/sections/projects/MajorProjectsSection";
import { majorProjects, usersProjects, projectCounts } from "@/data/projects";

const categories = [
  { id: "all", label: "All projects", count: projectCounts.total },
  { id: "ai", label: "AI & Agents", count: projectCounts.ai },
  { id: "fullstack", label: "Full Stack & Backend", count: projectCounts.fullstack },
  { id: "users", label: "With real users", count: projectCounts.users },
  { id: "games", label: "Games", count: projectCounts.games },
  { id: "major", label: "Major", count: projectCounts.major },
  { id: "minor", label: "Minor", count: projectCounts.minor },
];

export default function ProjectsSection() {
  const movieDog = usersProjects.find((project) => project.liveLink === "https://moviedog.vercel.app/");
  const featuredProjects = majorProjects.map((project) =>
    project.liveLink === "https://anime-kai-rho.vercel.app/" && movieDog ? movieDog : project
  );
  return (
    <>
      <section className="w-full scroll-m-27.5" id="projects">
        <div className="container space-y-6 md:space-y-8">
          <SectionHeadingPill>
            <FolderGit2 size={18} className="text-pink-400" />
            <p>Projects</p>
          </SectionHeadingPill>
          <SectionHeading subText="Featured builds across AI agents, production backends and real-time apps. Pick a category to see every project in it.">
            <span className="flex flex-wrap items-center gap-3">
              <span>My Creations</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-wider text-zinc-400">{projectCounts.major} Major Projects</span>
            </span>
          </SectionHeading>
          <nav aria-label="Project categories" className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={category.id === "all" ? "/projects" : `/projects?category=${category.id}`}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors ${
                  category.id === "all"
                    ? "border-zinc-200 bg-white text-zinc-950 hover:bg-zinc-200"
                    : "border-zinc-800 bg-zinc-900/60 text-zinc-300 hover:border-zinc-600 hover:bg-zinc-800 hover:text-white"
                }`}
              >
                <span>{category.label}</span>
                <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${category.id === "all" ? "bg-zinc-200 text-zinc-900" : "bg-zinc-800 text-zinc-400"}`}>
                  {category.count}
                </span>
              </Link>
            ))}
          </nav>
          <MajorProjectsSection projects={featuredProjects} />
        </div>
      </section>
      <SectionDivider />
    </>
  );
}
