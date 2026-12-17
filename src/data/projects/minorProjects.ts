import { ProjectType } from "@/types";

export const minorProjects: ProjectType[] = [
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
