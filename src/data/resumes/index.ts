// Generated assets come from scripts/build-resume.sh (resume/*.tex -> PDF, page image, link positions).
import general from "./general.json";
import fde from "./fde.json";
import ai from "./ai.json";
import fullstack from "./fullstack.json";

export type ResumeLink = { href: string; left: number; top: number; width: number; height: number };

export type Resume = {
  id: ResumeId;
  title: string;
  pdf: string;
  image: string;
  links: ResumeLink[];
};

export type ResumeId = "general" | "fde" | "ai" | "fullstack";

export const resumes: Record<ResumeId, Resume> = {
  general: {
    id: "general",
    title: "Resume",
    pdf: `/resume/honours.resume.2026.pdf?v=${general.version}`,
    image: `/resume/resume.svg?v=${general.version}`,
    links: general.links,
  },
  fde: {
    id: "fde",
    title: "Forward Deployed Engineer resume",
    pdf: `/resume/honours-resume-fde.pdf?v=${fde.version}`,
    image: `/resume/resume-fde.svg?v=${fde.version}`,
    links: fde.links,
  },
  ai: {
    id: "ai",
    title: "AI Engineer resume",
    pdf: `/resume/honours-resume-ai.pdf?v=${ai.version}`,
    image: `/resume/resume-ai.svg?v=${ai.version}`,
    links: ai.links,
  },
  fullstack: {
    id: "fullstack",
    title: "Full Stack & Backend Engineer resume",
    pdf: `/resume/honours-resume-fullstack.pdf?v=${fullstack.version}`,
    image: `/resume/resume-fullstack.svg?v=${fullstack.version}`,
    links: fullstack.links,
  },
};
