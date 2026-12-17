import SectionDivider from "@/components/SectionDivider";
import SectionHeading from "@/components/SectionHeading";
import SectionHeadingPill from "@/components/SectionHeadingPill";
import SkillsBadge from "@/components/SkillsBadge";
import Trophy, { type TrophyTier } from "@/components/Trophy";
import { Award } from "lucide-react";
import React from "react";

type Win = {
  event: string;
  place: string;
  tier: TrophyTier;
  organiser: string;
  detail?: string;
  tags: string[];
  latest?: boolean;
};

// Most recent first.
const wins: Win[] = [
  {
    event: "DevJams",
    place: "2nd Runner-up",
    tier: "bronze",
    organiser: "Organised by the GDG (Google Developer Groups) club",
    tags: ["GDG"],
    latest: true,
  },
  {
    event: "iOS Developer Night",
    place: "1st Place",
    tier: "gold",
    organiser: "KIET · Sustainable and Social Impact Track",
    detail: "Won the track with Parkezy, an iOS smart parking application.",
    tags: ["Parkezy", "iOS"],
  },
  {
    event: "Hackathon at SRM College",
    place: "1st Runner-up",
    tier: "silver",
    organiser: "Organised by SRM College in collaboration with Punjab National Bank",
    tags: ["SRM College", "Punjab National Bank"],
  },
];

const placeColour: Record<TrophyTier, string> = {
  gold: "text-amber-300",
  silver: "text-zinc-300",
  bronze: "text-orange-300",
};

export default function HackathonsSection() {
  return (
    <>
      <section className="w-full scroll-m-27.5" id="hackathons">
        <div className="container space-y-6 md:space-y-8">
          <SectionHeadingPill>
            <Award size={18} className="text-yellow-400" />
            <p>Hackathons</p>
          </SectionHeadingPill>

          <SectionHeading subText="Podium finishes from hackathons and developer events, building against the clock with a team.">
            Hackathon Wins
          </SectionHeading>

          <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {wins.map((win, index) => (
              <li
                key={win.event}
                className="group flex gap-4 rounded-2xl border border-zinc-900/50 bg-zinc-950/20 p-4 transition-colors duration-300 hover:border-zinc-800/80 hover:bg-zinc-900/30 md:flex-col md:gap-5 md:p-5"
              >
                <div className="flex w-14 shrink-0 items-start justify-center pt-1 md:w-full md:justify-start md:pt-0">
                  <Trophy tier={win.tier} size={56} delay={index * 1.6} className="relative z-10" />
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <div className="flex min-h-5 flex-wrap items-center gap-2">
                    <p className={`text-xs font-semibold uppercase tracking-[0.14em] ${placeColour[win.tier]}`}>{win.place}</p>
                    {win.latest ? (
                      <span className="rounded-full border border-purple-400/30 bg-purple-400/10 px-2 py-px text-[10px] leading-4 font-medium uppercase tracking-wider text-purple-300">
                        Latest
                      </span>
                    ) : null}
                  </div>
                  <h4 className="text-lg font-bold tracking-tight text-zinc-100 sm:text-xl">{win.event}</h4>
                  <p className="text-sm leading-relaxed text-zinc-400">{win.organiser}</p>
                  {win.detail ? <p className="text-sm leading-relaxed text-zinc-400">{win.detail}</p> : null}
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
                    {win.tags.map((tag) => (
                      <SkillsBadge key={tag} size="sm">
                        {tag}
                      </SkillsBadge>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SectionDivider />
    </>
  );
}
