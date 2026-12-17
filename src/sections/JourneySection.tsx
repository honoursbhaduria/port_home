"use client";

import { useRef, type CSSProperties } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import SectionDivider from "@/components/SectionDivider";
import SectionHeading from "@/components/SectionHeading";
import SectionHeadingPill from "@/components/SectionHeadingPill";
import ResumeCard from "@/components/ResumeCard";
import { Route, Database, PanelsTopLeft, BrainCircuit, Rocket, Trophy } from "lucide-react";
import Link from "next/link";
import TrophyArt, { type TrophyTier } from "@/components/Trophy";
import type { ResumeId } from "@/data/resumes";

type Stage = {
  step: string;
  title: string;
  icon: typeof Database;
  summary: string;
  proof: string[];
  stack: string[];
  resume: ResumeId;
  resumeLabel: string;
};

const wins: { place: string; event: string; note: string; tier: TrophyTier; className: string; placeColor: string }[] = [
  {
    place: "1st Place",
    event: "iOS Developer Night",
    note: "KIET · Social Impact track, with Parkezy",
    tier: "gold",
    className: "border-amber-400/25 from-amber-400/10 to-transparent",
    placeColor: "text-amber-300",
  },
  {
    place: "1st Runner-Up",
    event: "SRM College Hackathon",
    note: "Run with Punjab National Bank",
    tier: "silver",
    className: "border-zinc-400/25 from-zinc-300/10 to-transparent",
    placeColor: "text-zinc-300",
  },
  {
    place: "2nd Runner-Up",
    event: "DevJams",
    note: "Google Developer Groups (GDG)",
    tier: "bronze",
    className: "border-orange-400/25 from-orange-400/10 to-transparent",
    placeColor: "text-orange-300",
  },
];

const stages: Stage[] = [
  {
    step: "01",
    title: "Backend",
    icon: Database,
    summary: "Started where the data lives: APIs, schemas, queues and the failure cases nobody sees.",
    proof: [
      "LawVriksh: FastAPI microservices, gRPC APIs and PDF processing for a legal-tech platform",
      "Parkezy: 89+ endpoint FastAPI backend, 26 tables, 259 tests; 69k-request load test with zero 5xx",
    ],
    stack: ["FastAPI", "Django", "PostgreSQL", "gRPC", "Celery", "Redis"],
    resume: "fullstack",
    resumeLabel: "Full Stack & Backend resume",
  },
  {
    step: "02",
    title: "Full Stack",
    icon: PanelsTopLeft,
    summary: "Then owned the whole feature: schema to UI, deployed and used by real people.",
    proof: [
      "MovieDog: Socket.IO watch parties that keep playback in sync across viewers, plus cached LLM picks",
      "PearlThoughts: Django + React scheduling features with MongoDB and BullMQ jobs",
    ],
    stack: ["React", "Next.js", "TypeScript", "Django", "MongoDB", "WebSockets"],
    resume: "fullstack",
    resumeLabel: "Full Stack & Backend resume",
  },
  {
    step: "03",
    title: "AI Engineer",
    icon: BrainCircuit,
    summary: "Moved into LLM systems that have to be right: agents, retrieval, guardrails and voice.",
    proof: [
      "Twiggle: multi-step LangGraph travel-planning workflows in production",
      "CogniVault: guardrailed agentic RAG with Qdrant retrieval, FlashRank reranking and RAGAS evals",
    ],
    stack: ["LangGraph", "LangChain", "RAG", "Qdrant", "MediaPipe", "Claude Code"],
    resume: "ai",
    resumeLabel: "AI Engineer resume",
  },
  {
    step: "04",
    title: "Forward Deployed Engineer",
    icon: Rocket,
    summary: "Now: sitting with the problem, building the fix and shipping it the same week.",
    proof: [
      "Twiggle: Founding Engineer (full-time), owning features from customer need to production",
      "Checkout: voice interview product from resume upload to readiness report, with a 7-dimension job-fit score",
    ],
    stack: ["Product ownership", "Rapid prototyping", "Integrations", "Deployment"],
    resume: "fde",
    resumeLabel: "FDE resume",
  },
];

// Scroll-in motion for each step: the node pops in, then its card slides up.
const nodeMotion = {
  initial: { scale: 0.4, opacity: 0 },
  whileInView: { scale: 1, opacity: 1 },
  viewport: { once: true, margin: "0px 0px -20% 0px" },
  transition: { type: "spring", stiffness: 260, damping: 20 },
} as const;
const cardMotion = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -15% 0px" },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.08 },
} as const;

export default function JourneySection() {
  const timelineRef = useRef<HTMLOListElement>(null);
  // The rail fills as the timeline scrolls past the middle of the screen.
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 60%", "end 60%"] });
  const railFill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <>
      <section className="w-full scroll-m-27.5" id="journey">
        <div className="container space-y-6 md:space-y-8">
          <SectionHeadingPill>
            <Route size={18} className="text-sky-400" />
            <p>Journey</p>
          </SectionHeadingPill>

          <SectionHeading subText="Each step built on the last. Open the resume for the role you're hiring for.">
            Backend → Full Stack → AI → FDE
          </SectionHeading>

          <ol ref={timelineRef} className="relative space-y-4 pb-8 md:space-y-5">
            {/* Timeline rail, ending in a dot below the last step */}
            <span aria-hidden="true" className="absolute bottom-0 left-[21px] top-6 w-0.5 rounded-full bg-zinc-800">
              <motion.span
                style={{ scaleY: railFill }}
                className="absolute inset-0 origin-top rounded-full bg-zinc-300"
              />
              <span className="absolute -bottom-1 left-1/2 size-3 -translate-x-1/2 rounded-full border-2 border-zinc-300 bg-zinc-950" />
            </span>
            {stages.map((stage, stageIndex) => (
              <li key={stage.title} className="relative flex gap-4 md:gap-6">
                <motion.span
                  {...nodeMotion}
                  className="relative z-10 flex size-11 shrink-0 items-center justify-center icon-shimmer rounded-full border border-zinc-700 bg-zinc-950"
                  style={{ "--shimmer-delay": `${stageIndex * 0.7}s` } as CSSProperties}
                >
                  <stage.icon size={19} strokeWidth={1.5} className="text-zinc-200" />
                </motion.span>
                <motion.div {...cardMotion} className="flex-1 space-y-3 rounded-2xl border border-zinc-900/80 bg-zinc-950/30 p-4 transition-colors duration-300 hover:border-zinc-800 sm:p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-lg font-bold tracking-tight text-zinc-100 sm:text-xl">
                      <span className="mr-2 font-mono text-sm text-zinc-500">{stage.step}</span>
                      {stage.title}
                    </h4>
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-300">{stage.summary}</p>
                  <ul className="list-disc space-y-1 pl-4 text-sm leading-relaxed text-zinc-400 marker:text-zinc-600">
                    {stage.proof.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex flex-wrap gap-1.5">
                      {stage.stack.map((tech) => (
                        <span key={tech} className="rounded-md border border-zinc-800 px-2 py-0.5 text-[11px] text-zinc-400">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <ResumeCard resumeId={stage.resume} label={stage.resumeLabel} className="px-3 py-1.5 text-xs sm:text-sm" />
                  </div>
                </motion.div>
              </li>
            ))}
            <li className="relative flex gap-4 md:gap-6">
              <motion.span
                {...nodeMotion}
                className="relative z-10 flex size-11 shrink-0 items-center justify-center icon-shimmer rounded-full border border-zinc-700 bg-zinc-950"
                style={{ "--shimmer-delay": "2.8s" } as CSSProperties}
              >
                <Trophy size={19} strokeWidth={1.5} className="text-zinc-200" />
              </motion.span>
              <motion.div {...cardMotion} className="flex-1 space-y-4 rounded-2xl border border-zinc-900/80 bg-zinc-950/30 p-4 sm:p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-lg font-bold tracking-tight text-zinc-100 sm:text-xl">
                    <span className="mr-2 font-mono text-sm text-zinc-500">05</span>
                    Wins along the way
                  </h4>
                  <Link href="#hackathons" className="text-sm text-zinc-400 underline-offset-4 hover:text-white hover:underline">
                    Details →
                  </Link>
                </div>
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {wins.map((win, index) => (
                    <motion.li
                      key={win.event}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: 0.2 + index * 0.12 }}
                      className={`flex items-center gap-3 rounded-xl border bg-gradient-to-b p-3 sm:flex-col sm:items-start sm:gap-2 sm:p-4 ${win.className}`}
                    >
                      <TrophyArt tier={win.tier} size={40} delay={index * 1.6} className="shrink-0" />
                      <div className="min-w-0">
                        <p className={`text-xs font-bold uppercase tracking-[0.14em] ${win.placeColor}`}>{win.place}</p>
                        <p className="mt-0.5 font-semibold leading-snug text-zinc-100">{win.event}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">{win.note}</p>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </li>
          </ol>
        </div>
      </section>

      <SectionDivider />
    </>
  );
}
