"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Download, FileText, X } from "lucide-react";

import { resumes, type ResumeId } from "@/data/resumes";
import { cn } from "@/lib/utils";

function linkLabel(href: string) {
  if (href.startsWith("mailto:")) return `Email ${href.slice(7)}`;
  if (href.startsWith("tel:")) return `Call ${href.slice(4)}`;
  return `Open ${href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}`;
}

export default function ResumeCard({
  resumeId = "general",
  label = "View resume",
  className,
}: {
  resumeId?: ResumeId;
  label?: string;
  className?: string;
}) {
  const resume = resumes[resumeId];
  const resumeUrl = resume.pdf;
  const pageAlt = `Honours Bhadauria's ${resume.title.toLowerCase()}: experience, projects, skills, and achievements`;
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  // Start loading the pages as soon as someone shows intent, so they are ready when the dialog opens.
  const [warm, setWarm] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [open]);

  function openResume() {
    setWarm(true);
    setOpen(true);
    dialog.current?.showModal();
  }

  return (
    <>
      <button
        type="button"
        onClick={openResume}
        onPointerEnter={() => setWarm(true)}
        onFocus={() => setWarm(true)}
        onTouchStart={() => setWarm(true)}
        className={cn(
          "resume-shimmer relative inline-flex items-center gap-2 overflow-hidden rounded-lg border border-zinc-700 bg-zinc-900/70 px-4 py-2 text-sm font-medium text-zinc-100 transition hover:-translate-y-0.5 hover:border-purple-400/50 hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-purple-400",
          className,
        )}
      >
        <FileText size={16} className="shrink-0 text-purple-300" />
        <span>{label}</span>
      </button>
      <dialog
        ref={dialog}
        aria-label={resume.title}
        onClose={() => setOpen(false)}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        className="fixed inset-0 m-auto h-fit max-h-[92dvh] w-[calc(100%-1rem)] max-w-3xl flex-col overflow-hidden open:flex rounded-2xl border border-zinc-700/70 bg-zinc-950 p-0 text-white shadow-2xl backdrop:bg-black/80 backdrop:backdrop-blur-sm sm:w-[calc(100%-3rem)]"
      >
        <div className="flex shrink-0 items-center justify-end gap-5 px-4 pb-1 pt-2.5 text-zinc-400">
          <a
            href={resumeUrl}
            download={resumeUrl.split("?")[0].split("/").pop()}
            aria-label="Download resume PDF"
            title="Download resume PDF"
            className="cursor-pointer transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-purple-400"
          >
            <Download size={20} strokeWidth={2.25} />
          </a>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label="Close resume"
            title="Close"
            className="cursor-pointer appearance-none border-0 bg-transparent p-0 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-purple-400"
          >
            <X size={22} strokeWidth={2.25} />
          </button>
        </div>
        <div role="region" aria-label="Resume document" tabIndex={0} className="min-h-0 flex-1 overflow-auto overscroll-contain px-2 pb-2 focus-visible:outline-none sm:px-3 sm:pb-3">
          {open || warm ? (
            <div className="relative overflow-hidden rounded-sm bg-white">
              <Image
                src={resume.image}
                alt={pageAlt}
                width={612}
                height={792}
                // Vector SVG straight from the LaTeX PDF: served as-is so it stays sharp at any zoom.
                unoptimized
                loading="eager"
                className="block h-auto w-full"
              />
              {/* Every link from the LaTeX PDF, placed over the page image so it is clickable here too. */}
              {resume.links.map((link) => (
                <a
                  key={`${link.href}-${link.left}-${link.top}`}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={linkLabel(link.href)}
                  title={link.href.replace(/^(mailto|tel):/, "")}
                  className="absolute rounded-[2px] transition-colors hover:bg-purple-500/15 focus-visible:bg-purple-500/15 focus-visible:outline-2 focus-visible:outline-purple-500"
                  style={{
                    left: `${link.left}%`,
                    top: `${link.top}%`,
                    width: `${link.width}%`,
                    height: `${link.height}%`,
                  }}
                />
              ))}
            </div>
          ) : null}
        </div>
      </dialog>
    </>
  );
}
