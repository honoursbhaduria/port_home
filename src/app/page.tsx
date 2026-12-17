import ContactSection from "@/sections/ContactSection";
import ExperienceSection from "@/sections/ExperienceSection";
import HackathonsSection from "@/sections/HackathonsSection";
import IntroSection from "@/sections/IntroSection";
import ProjectsSection from "@/sections/ProjectsSection";
import SkillsSection from "@/sections/SkillsSection";

export default function HomePage() {
  return (
    <>
      <IntroSection />

      <SkillsSection />

      <ProjectsSection />

      <ExperienceSection />

      <HackathonsSection />

      <ContactSection />
    </>
  );
}
