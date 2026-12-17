"use client";

import React from "react";
import { ActivityCalendar, type Activity } from "react-activity-calendar";

const USERNAME = "Honoursbhaduria";
// Same public source react-github-calendar uses; fetched directly so we can show stats and per-day counts.
const API = `https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`;

// Dark-friendly ramp: quiet day -> violet -> fuchsia -> pink -> amber for the busiest days.
const theme = {
  light: ["#27272a", "#5b21b6", "#a21caf", "#ec4899", "#fbbf24"],
  dark: ["#1f1f23", "#5b21b6", "#a21caf", "#ec4899", "#fbbf24"],
};

// One request per page load, shared by the heatmap and the journey stats.
let contributionsRequest: Promise<Activity[]> | null = null;
export function loadContributions() {
  contributionsRequest ??= fetch(API)
    .then((response) => {
      if (!response.ok) throw new Error(String(response.status));
      return response.json() as Promise<{ contributions: Activity[] }>;
    })
    .then((json) => json.contributions)
    .catch((error) => {
      contributionsRequest = null;
      throw error;
    });
  return contributionsRequest;
}

type Tooltip = { text: string; x: number; y: number } | null;

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function GithubHeatmap() {
  const [data, setData] = React.useState<Activity[] | null>(null);
  const [failed, setFailed] = React.useState(false);
  const [tooltip, setTooltip] = React.useState<Tooltip>(null);
  const wrapper = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    let active = true;
    loadContributions()
      .then((contributions) => active && setData(contributions))
      .catch(() => active && setFailed(true));
    return () => {
      active = false;
    };
  }, []);

  // On narrow screens the year scrolls sideways: start at the latest weeks, not the oldest.
  React.useEffect(() => {
    if (!data) return;
    const frame = requestAnimationFrame(() => {
      const scroller = Array.from(wrapper.current?.querySelectorAll<HTMLElement>("*") ?? []).find(
        (element) => element.scrollWidth > element.clientWidth + 1 && getComputedStyle(element).overflowX !== "visible"
      );
      if (scroller) scroller.scrollLeft = scroller.scrollWidth;
    });
    return () => cancelAnimationFrame(frame);
  }, [data]);

  // One tooltip for the whole grid (event delegation) instead of hundreds of tooltip components.
  function showTooltip(event: React.PointerEvent<HTMLDivElement>) {
    const target = (event.target as Element).closest<SVGRectElement>("rect[data-date]");
    const box = wrapper.current?.getBoundingClientRect();
    if (!target || !box) {
      if (tooltip) setTooltip(null);
      return;
    }
    const count = Number(target.dataset.count);
    const rect = target.getBoundingClientRect();
    setTooltip({
      text: `${count === 0 ? "No" : count} commit${count === 1 ? "" : "s"} on ${formatDate(target.dataset.date!)}`,
      x: rect.left - box.left + rect.width / 2,
      y: rect.top - box.top,
    });
  }

  if (failed) {
    return (
      <a
        href={`https://github.com/${USERNAME}`}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-zinc-400 underline-offset-4 hover:text-white hover:underline"
      >
        See my GitHub activity
      </a>
    );
  }

  return (
    <div className="w-full">
      <div
        ref={wrapper}
        className="relative flex justify-center"
        onPointerMove={showTooltip}
        onPointerLeave={() => setTooltip(null)}
      >
        <ActivityCalendar
          data={data ?? []}
          loading={!data}
          blockSize={15}
          blockRadius={3}
          blockMargin={3}
          fontSize={12}
          colorScheme="dark"
          theme={theme}
          labels={{ totalCount: "{{count}} contributions in the last year" }}
          renderBlock={(block, activity) => {
            const rect = React.cloneElement(block, {
              "data-date": activity.date,
              "data-count": activity.count,
            } as React.SVGProps<SVGRectElement>);
            if (activity.count === 0) return rect;
            // Print the day's commit count inside its square.
            const { x = 0, y = 0, width = 15, height = 15 } = block.props as { x?: number; y?: number; width?: number; height?: number };
            return (
              <g>
                {rect}
                <text
                  x={Number(x) + Number(width) / 2}
                  y={Number(y) + Number(height) / 2}
                  dominantBaseline="central"
                  textAnchor="middle"
                  fontSize={activity.count > 99 ? 6 : 8}
                  fontWeight={700}
                  fill={activity.level >= 3 ? "#18181b" : "#f5f3ff"}
                  pointerEvents="none"
                >
                  {activity.count}
                </text>
              </g>
            );
          }}
        />
        {tooltip ? (
          <div
            role="tooltip"
            className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-md border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs font-medium text-zinc-100 shadow-lg"
            style={{ left: tooltip.x, top: tooltip.y - 6 }}
          >
            {tooltip.text}
          </div>
        ) : null}
      </div>
    </div>
  );
}
