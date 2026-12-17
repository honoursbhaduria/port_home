import { ProjectType } from "@/types";

export const majorProjects: ProjectType[] = [
  {
    image: "/projects/major/parkezy.png",
    video: "/projects/major/parkezy.mp4",
    title: "Parkezy – Smart Parking Marketplace",
    tags: ["fullstack"],
    description:
      "Two-sided parking marketplace: drivers search nearby spots (PostGIS geo-search), book with Razorpay and unlock gates via a single-use rotating QR code or offline PIN; hosts list spaces and withdraw earnings. 89+ endpoint FastAPI backend, 26 tables, 259 tests and a transactional outbox on Celery. k6 load test: 69,424 requests with zero 5xx, 100 concurrent bookings for one slot yield exactly 1 success, and a killed API worker drops 0 of 1,957 requests.",
    status: "Completed",
    isUpdatingConstantly: true,
    technologies: ["React Native", "Expo", "FastAPI", "PostgreSQL", "PostGIS", "Celery", "Redis", "Razorpay", "k6"],
    liveLink: "https://parkezy-landing.vercel.app/",
    repoLink: "https://github.com/honoursbhaduria/Parkezy-2.0",
  },
  {
    image: "/projects/major/arize.png",
    video: "/projects/major/arize.mp4",
    title: "Arize – AI Fitness Coach",
    tags: ["ai", "fullstack"],
    description:
      "AI fitness coach with real-time posture analysis: MediaPipe Pose tracks body landmarks from the webcam, computes joint angles and counts squats, push-ups and bicep curls with live form feedback (\"Curl higher\", \"Stand tall at the top\"). Also chat coaching, food-photo nutrition analysis and workout tracking on a Django REST backend (43 endpoints, 41 tests) plus a FastAPI service, with a LangGraph model-fallback chain so the coach never goes dark.",
    status: "Completed",
    isUpdatingConstantly: true,
    technologies: ["MediaPipe", "OpenCV", "Django", "DRF", "FastAPI", "LangGraph", "React"],
    liveLink: "https://arize-theta.vercel.app/",
    repoLink: "https://github.com/honoursbhaduria/ARIZE",
  },
  {
    image: "/projects/major/cognivault-dev.png",
    video: "/projects/major/cognivault-dev.mp4",
    title: "CogniVault – Guardrailed Agentic RAG",
    tags: ["ai"],
    description:
      "Enterprise document RAG: a 3-node LangGraph agent (planner, retriever, responder) answers over PDF, Office, HTML and text uploads. NeMo Guardrails block jailbreaks and off-topic prompts before retrieval, Qdrant search runs over two vector fields with FlashRank cross-encoder reranking, and a Portkey to Groq gateway adds 3-tier model fallback with retries. Evaluated with RAGAS on a golden dataset and traced with Logfire.",
    status: "Completed",
    isUpdatingConstantly: true,
    technologies: ["LangGraph", "FastAPI", "Qdrant", "NeMo Guardrails", "FlashRank", "RAGAS", "Docker"],
    liveLink: "https://cognivault-dev.vercel.app/",
    repoLink: "https://github.com/honoursbhaduria/RAG",
  },
  {
    image: "/projects/minor/checkout-emp.png",
    video: "/projects/minor/checkout-emp.mp4",
    title: "Checkout – AI Interview Simulator",
    tags: ["ai", "fullstack"],
    description:
      "Resume and job description to interview-ready: an explainable 7-dimension weighted job-fit score, a 3-stage adaptive voice interview streamed over WebSockets with a 3-step speech-to-text fallback starting from Whisper, and in-browser TTS. 28 endpoints, JWT refresh rotation, SSRF blocking and prompt-injection boundaries around uploaded documents.",
    status: "Completed",
    isUpdatingConstantly: true,
    technologies: ["FastAPI", "React", "Whisper", "WebSockets", "PostgreSQL", "Redis", "Qdrant"],
    liveLink: "https://checkout-emp.vercel.app/",
    repoLink: "https://github.com/honoursbhaduria/checkout",
  },
  {
    image: "/projects/major/anime-kai.png",
    // Animated home-screen capture; a fresh tour requires a demo login.
    video: "/projects/major/anime-kai.mp4",
    title: "Anime Kai",
    tags: ["fullstack"],
    description:
      "Anime discovery and watchlist app on Jikan and AniList GraphQL data, with Supabase auth and per-user watchlists. Express backend (20 routes) aggregates playback from multiple providers through a cached server-side HLS proxy.",
    status: "Completed",
    isUpdatingConstantly: true,
    technologies: ["React", "TypeScript", "Express", "Supabase", "hls.js", "Tailwind CSS"],
    liveLink: "https://anime-kai-rho.vercel.app/",
  },
];
