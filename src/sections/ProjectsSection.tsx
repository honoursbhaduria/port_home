import SectionDivider from "@/components/SectionDivider";
import SectionHeading from "@/components/SectionHeading";
import SectionHeadingPill from "@/components/SectionHeadingPill";
import { FolderGit2 } from "lucide-react";
import ProjectsShowcase from "@/sections/projects/ProjectsShowcase";
import { majorProjects, usersProjects } from "@/data/projects";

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
          <SectionHeading subText="Featured builds across AI agents, production backends and real-time apps. Pick a category to explore.">
            My Creations
          </SectionHeading>
          <ProjectsShowcase featured={featuredProjects} />
        </div>
      </section>
      <SectionDivider />
    </>
  );
}
