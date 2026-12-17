import { ProjectType } from "@/types";

export const usersProjects: ProjectType[] = [
  {
    image: "/projects/users/cybervidya.pages.dev.png",
    video: "/projects/users/cybervidya.pages.dev.mp4",
    title: "CyberVidya – KIET Attendance & Academic Portal",
    tags: ["fullstack"],
    description:
      "Open-source attendance and academics portal used daily by KIET students (2,000+ daily users). I contribute features including the theory and blended attendance-average logic and the FAQ, plus mobile extension guides and fixes.",
    status: "Completed",
    isUpdatingConstantly: true,
    technologies: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Browser Extensions"],
    liveLink: "https://cybervidya.pages.dev/",
    repoLink: "https://github.com/honoursbhaduria/attendance-kiet",
  },
  {
    image: "/projects/users/movie-dog.png",
    video: "/projects/users/movie-dog.mp4",
    title: "MovieDog – Watch Parties & AI Picks",
    tags: ["ai", "fullstack"],
    description:
      "Movie discovery app with Socket.IO watch parties that keep playback in sync across viewers, cached LLM recommendations as structured JSON and a chatbot grounded with Google Search that retries and falls back on rate limits.",
    status: "Completed",
    isUpdatingConstantly: true,
    technologies: ["React", "Socket.IO", "Node.js", "LLM", "TMDB API"],
    liveLink: "https://moviedog.vercel.app/",
  },
];
