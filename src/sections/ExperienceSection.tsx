import SectionDivider from "@/components/SectionDivider";
import SectionHeading from "@/components/SectionHeading";
import SectionHeadingPill from "@/components/SectionHeadingPill";
import ExperienceCard from "@/components/ExperienceCard";
import { BriefcaseBusiness } from "lucide-react";
import React from "react";
import { ExperienceType } from "@/types";

const experience: ExperienceType[] = [
  {
    title: "Founding Engineer · Full-time",
    company: "Twiggle",
    image: "/experience/twiggle.png",
    video: "/experience/twiggle.mp4",
    companyLink: "https://www.twiggle.co.in/",
    duration: "Nov 2025 – Present",
    description: "Founding engineer building backend and AI features for personalized travel planning.",
    highlights: [
      "Joined as AI Engineer Intern (Nov 2025 – Jun 2026, 8 months); now a full-time Founding Engineer.",
      "Built Django backend features for personalized trips and travel recommendations.",
      "Developed multi-step travel planning workflows using LangChain and LangGraph.",
    ],
    technologies: ["Django", "Python", "LangChain", "LangGraph"],
  },
  {
    title: "Full Stack Developer Intern",
    company: "PearlThoughts",
    image: "/experience/pearl-thoughts.png",
    video: "/experience/pearl-thoughts.mp4",
    companyLink: "https://pearlthoughts.com/",
    duration: "Jun 2026 – Jul 2026",
    description: "Built full-stack features for doctor–patient scheduling workflows.",
    highlights: [
      "Developed REST APIs and backend features for doctor–patient scheduling workflows.",
      "Worked with Django, React.js, MongoDB, BullMQ, and LangGraph-based features.",
    ],
    technologies: ["Django", "React.js", "MongoDB", "BullMQ", "LangGraph"],
  },
  {
    title: "Backend Developer Intern",
    company: "LawVriksh",
    image: "/experience/lawvriksh.png",
    video: "/experience/lawvriksh.mp4",
    companyLink: "https://www.lawvriksh.com/",
    duration: "Apr 2026 – May 2026",
    description: "Developed backend services for a legal-tech platform.",
    highlights: [
      "Built FastAPI microservices and backend APIs for case and client management.",
      "Worked on authentication, business logic, gRPC APIs, and PDF document processing.",
    ],
    technologies: ["FastAPI", "Django", "Python", "gRPC", "Microservices"],
  },
  {
    title: "Open Source Contributor",
    company: "CyberVidya",
    image: "/projects/users/cybervidya.pages.dev.png",
    video: "/projects/users/cybervidya.pages.dev.mp4",
    companyLink: "https://cybervidya.pages.dev/",
    duration: "2025 – Present",
    description: "Contribute features to the attendance portal KIET students use every day.",
    highlights: [
      "Contribute to the open-source attendance and academics portal used by 2,000+ KIET students daily.",
      "Built the theory and blended attendance-average logic and the FAQ section, plus mobile install guides and fixes.",
    ],
    technologies: ["React", "TypeScript", "Vite", "Browser Extensions"],
  },
];

export default function ExperienceSection() {
  return (
    <>
      <section className="w-full scroll-m-27.5" id="experience">
        <div className="container space-y-6 md:space-y-8">
          <SectionHeadingPill>
            <BriefcaseBusiness size={18} className="text-amber-500" />
            <p>Experience</p>
          </SectionHeadingPill>

          <SectionHeading subText="Applying my skills in real-world projects to deliver scalable and impactful solutions, while creating projects and participating in hackathons.">
            Professional Experience
          </SectionHeading>

          <div className="grid grid-cols-1 gap-4">
            {experience.map((exp, idx) => (
              <ExperienceCard key={idx} experience={exp} />
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />
    </>
  );
}
