import { ProjectType } from "@/types";

const recentMinorProjects: ProjectType[] = [
  {
    image: "/projects/minor/scout.png",
    video: "/projects/minor/scout.mp4",
    title: "Scout – AI Recruitment Screening",
    tags: ["ai", "fullstack"],
    description:
      "AI phone-screening pipeline for recruiters: resume to screening plan to call to evidence-linked report to ranking, with a recruiter approving every step. FastAPI API plus a separate worker on a Postgres-native job queue (FOR UPDATE SKIP LOCKED, leased jobs with expiry recovery), 49 endpoints, 28 tables under row-level security, idempotent webhooks, a Postgres-backed rate limiter and prompt-injection tests on uploaded resumes.",
    status: "Completed",
    isUpdatingConstantly: true,
    technologies: ["Next.js", "FastAPI", "PostgreSQL", "Supabase", "Voice AI", "Docker"],
    liveLink: "https://scout-callsu.vercel.app/",
  },
  {
    image: "/projects/minor/windy.png",
    video: "/projects/minor/windy.mp4",
    title: "Windy – GB Wind Forecast Intelligence",
    tags: ["ai", "fullstack"],
    description:
      "Decision-time evaluator for GB wind generation forecasts: picks the Elexon forecast that was actually published before each trading cutoff (no hindsight bias) and scores it against metered output. On January 2026 it covered 744/744 half-hourly intervals: MAE 1,932 MW, RMSE 2,399 MW, WAPE 17.1%, with a systematic +15.4% over-forecast bias. Includes a LangGraph assistant for querying the results.",
    status: "Completed",
    isUpdatingConstantly: true,
    technologies: [
      "FastAPI",
      "React",
      "TypeScript",
      "Python",
      "LangGraph",
      "Tailwind CSS",
      "Groq API",
    ],
    liveLink: "https://windy-kappa.vercel.app/",
    repoLink: "https://github.com/honoursbhaduria/windy",
  },
  {
    image: "/projects/minor/exspo-scholar-ship.png",
    video: "/projects/minor/exspo-scholar-ship.mp4",
    title: "Scholarship Intelligence Platform",
    tags: ["fullstack"],
    description:
      "Crawls official Indian scholarship sources and keeps them verified: every extracted field must match a verbatim source quote with character offsets, scored by a deterministic 100-point confidence model. Audit run: 25 schemes discovered, 22 verified, 96 evidence quotes, 0 hallucinated fields, and SHA-256 snapshots with field-level change diffs.",
    status: "Completed",
    isUpdatingConstantly: true,
    technologies: ["FastAPI", "Celery", "Redis", "Playwright", "LLM extraction", "PostgreSQL", "React"],
    liveLink: "https://exspo-scholarship-cwarler.vercel.app/",
    repoLink: "https://github.com/honoursbhaduria/exspo-scholarship-cwarler",
  },
  {
    image: "/projects/minor/exspo-mailing-agent.png",
    video: "/projects/minor/exspo-mailing-agent.mp4",
    title: "GoScraping – Influencer Scraping Dashboard",
    tags: ["fullstack"],
    description:
      "Influencer discovery and outreach pipeline across Instagram, TikTok and YouTube: Scrapy + Playwright crawling, explicit qualification rules with recorded reasons, schema-validated LLM personalization and email outreach via Resend. Processed 461 profiles, qualifying 264 and rejecting 197 with an audit trail.",
    status: "Completed",
    isUpdatingConstantly: true,
    technologies: ["Scrapy", "Playwright", "FastAPI", "LLM", "PostgreSQL", "React"],
    liveLink: "https://exspo-mailing-agent-v1.vercel.app/",
    repoLink: "https://github.com/honoursbhaduria/exspo-mailing-agent",
  },
  {
    image: "/projects/minor/djnagoo-zero-to-pro.png",
    video: "/projects/minor/djnagoo-zero-to-pro.mp4",
    title: "Django Zero to Pro Course",
    tags: ["fullstack"],
    description:
      "Open learning repo of 17 hands-on Django projects, from models, views and forms to auth and deployment.",
    status: "Completed",
    isUpdatingConstantly: true,
    technologies: ["Django", "Python"],
    liveLink: "https://django-from-zero-to-pro.vercel.app/",
    repoLink: "https://github.com/honoursbhaduria/Django-From-Zero-to-Pro",
  },
];

/** Older, smaller builds: listed after everything else in the Minor, AI and Full Stack tabs. */
export const olderMinorProjects: ProjectType[] = [
  {
    image: "/projects/major/log-scanner.png",
    // Animated home-screen capture; a fresh tour requires a demo login.
    video: "/projects/major/log-scanner.mp4",
    title: "LogScanner – Cybersecurity Log Intelligence",
    tags: ["fullstack"],
    description:
      "Real-time log analysis engine using Pathway's streaming dataflow to parse server logs and classify vulnerabilities (SQLi, auth failures) into threat reports.",
    status: "Completed",
    isUpdatingConstantly: true,
    technologies: ["Django", "Pathway", "Python", "REST"],
    liveLink: "https://logscanner-ver.vercel.app/",
    repoLink: "https://github.com/honoursbhaduria/YOUR_LOGS_CHECKER",
  },
  {
    image: "/projects/minor/kestrel.png",
    video: "/projects/minor/kestrel.mp4",
    title: "Kestrel – AI Design-Review Agent for Architects",
    tags: ["ai", "fullstack"],
    description:
      "Interactive design-review and automated code-compliance platform for architects. Sits inside architectural CAD/BIM workflows to flag standards violations in real time, scan 2D floor plans with live coordinate tracking, compute deterministic buildable envelopes via Shapely & PostGIS, and propose non-destructive geometry fixes.",
    status: "Completed",
    isUpdatingConstantly: true,
    technologies: [
      "TanStack Start",
      "React 19",
      "Vite",
      "GSAP",
      "FastAPI",
      "Shapely",
      "PostGIS",
      "TypeScript",
    ],
    liveLink: "https://kestrel-arch.vercel.app/",
    repoLink: "https://github.com/honoursbhaduria/KESTREL",
  },
  {
    image: "/projects/minor/instant-mechanic.png",
    video: "/projects/minor/instant-mechanic.mp4",
    title: "Instant Mechanic – AI Car Care Platform",
    tags: ["ai", "fullstack"],
    description:
      "One platform for every car need — instant roadside help in 20 minutes, AI-powered diagnosis, transparent repair bills, and complete car care membership. Delhi NCR's trusted car care with AI Check, live service history and coverage.",
    status: "Completed",
    isUpdatingConstantly: true,
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "AI Diagnosis",
    ],
    liveLink: "https://instant-mechanic-task.vercel.app/",
    repoLink: "https://github.com/honoursbhaduria/instant-mechanic-task",
  },
  {
    image: "/projects/minor/saathi-v2.png",
    video: "/projects/minor/saathi-v2.mp4",
    title: "Saathi V2",
    tags: ["fullstack"],
    description:
      "Saathi V2 is my latest project, a comprehensive platform designed to provide support and resources for students. It features a modern UI and robust backend for a seamless user experience.",
    status: "In Progress",
    isUpdatingConstantly: true,
    technologies: ["React", "Next.js", "Tailwind CSS", "TypeScript"],
    liveLink: "https://saathi-v2.vercel.app/",
    repoLink: "https://github.com/honoursbhaduria/FAFO",
  },
  {
    image: "/projects/minor/esecure.png",
    video: "/projects/minor/esecure.mp4",
    title: "ESECURE – AI T&C Analyzer",
    tags: ["ai", "fullstack"],
    description:
      "Shipped a Chrome Extension + full-stack web app that ingests raw T&C text and returns a structured Gemini AI analysis including flagged risky clauses and a safety score.",
    status: "Completed",
    isUpdatingConstantly: true,
    technologies: ["Flask", "React", "TypeScript", "Gemini API"],
    liveLink: "https://esecure-orcin.vercel.app/",
    repoLink: "https://github.com/honoursbhaduria/ESECURE",
  },
  {
    image: "/projects/minor/canvas-blog-4u.png",
    video: "/projects/minor/canvas-blog-4u.mp4",
    title: "Canvas4Blog – RAG Research Blogging",
    tags: ["ai", "fullstack"],
    description:
      "Multi-source RAG pipeline that ingests a cluster of user-linked blogs, chunks and embeds content into a vector store, and auto-drafts context-aware research posts grounded in user knowledge.",
    status: "Completed",
    isUpdatingConstantly: true,
    technologies: ["React", "Python", "LangChain", "RAG"],
    liveLink: "https://canvas4blog.vercel.app/",
    repoLink: "https://github.com/honoursbhaduria/blog-app",
  },
  {
    image: "/projects/minor/plantcare-ai.png",
    video: "/projects/minor/plantcare-ai.mp4",
    title: "PlantCare AI – Rice Disease Detection",
    tags: ["ai"],
    description:
      "Achieved 96.67% validation accuracy on a 3-class rice leaf disease classifier; benchmarked 6 architectures and selected Xception as optimal via systematic ablation.",
    status: "Completed",
    isUpdatingConstantly: true,
    technologies: ["TensorFlow", "Keras", "Python", "Xception"],
    liveLink: "https://plantcare-ai-4ojf.onrender.com/",
    repoLink: "https://github.com/honoursbhaduria/PlantCare-AI-Advanced-Plant-Disease-Detection-Using-Transfer-Learning",
  },
];

export const minorProjects: ProjectType[] = [...recentMinorProjects, ...olderMinorProjects];
