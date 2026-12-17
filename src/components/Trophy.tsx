import { useId, type CSSProperties } from "react";
import styles from "./Trophy.module.css";

export type TrophyTier = "gold" | "silver" | "bronze";

type Metal = {
  shadow: string;
  dark: string;
  mid: string;
  light: string;
  shine: string;
};

const metals: Record<TrophyTier, Metal> = {
  gold: { shadow: "#4a3006", dark: "#8a5f12", mid: "#c99a2e", light: "#f3d27a", shine: "#fff8df" },
  silver: { shadow: "#2f353d", dark: "#68717c", mid: "#a9b2bc", light: "#e4e9ee", shine: "#ffffff" },
  bronze: { shadow: "#3b1d0a", dark: "#7c4419", mid: "#b56d35", light: "#e8aa72", shine: "#fff1e2" },
};

const defaultLabels: Record<TrophyTier, string> = {
  gold: "Winner trophy",
  silver: "1st runner-up trophy",
  bronze: "2nd runner-up trophy",
};

// Shapes shared by the metal fill and the clip path the light sweep is confined to.
const CUP = "M14 8H50V18C50 31 42.5 39 32 39C21.5 39 14 31 14 18Z";
const HANDLE_L = "M15 11.5C5 11 3.5 27 18.5 32L19.5 29C9 25 9 15.2 15 15Z";
const HANDLE_R = "M49 11.5C59 11 60.5 27 45.5 32L44.5 29C55 25 55 15.2 49 15Z";
const NECK = "M29.4 38.4C30 42 30.4 44.2 28.8 47H35.2C33.6 44.2 34 42 34.6 38.4Z";
const FOOT = "M23 49.4H41L44 58H20Z";
const STAR =
  "M32 17.2L33.55 20.6L37.2 21L34.45 23.45L35.25 27.1L32 25.2L28.75 27.1L29.55 23.45L26.8 21L30.45 20.6Z";

/**
 * A small metallic trophy drawn in SVG: cup, handles, stem, foot and a dark plinth with a
 * name plate. The metal is shaded like a polished cylinder, and a light band sweeps across it
 * every few seconds (switched off when the visitor prefers reduced motion).
 */
export default function Trophy({
  tier,
  size = 52,
  label,
  delay = 0,
  className,
}: {
  tier: TrophyTier;
  /** Rendered width in CSS pixels; the height follows the artwork's aspect ratio. */
  size?: number;
  /** Accessible name. Defaults to the place, e.g. "2nd runner-up trophy". */
  label?: string;
  /** Seconds to offset the sweep, so several trophies on screen do not glint in unison. */
  delay?: number;
  className?: string;
}) {
  const id = `trophy${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const m = metals[tier];
  const ref = (name: string) => `url(#${id}-${name})`;

  return (
    <svg
      role="img"
      aria-label={label ?? defaultLabels[tier]}
      viewBox="0 0 64 76"
      width={size}
      height={(size * 76) / 64}
      className={`${styles.trophy} ${className ?? ""}`}
      style={{ "--trophy-delay": `${delay}s` } as CSSProperties}
    >
      <defs>
        {/* Cylindrical metal: dark edges, a bright band left of centre, a rim light on the right. */}
        <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={m.shadow} />
          <stop offset="0.14" stopColor={m.dark} />
          <stop offset="0.3" stopColor={m.light} />
          <stop offset="0.38" stopColor={m.shine} />
          <stop offset="0.5" stopColor={m.light} />
          <stop offset="0.72" stopColor={m.mid} />
          <stop offset="0.9" stopColor={m.dark} />
          <stop offset="1" stopColor={m.light} />
        </linearGradient>
        {/* Rounds the bottom of the bowl. */}
        <linearGradient id={`${id}-depth`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.35" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id={`${id}-inside`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={m.shadow} />
          <stop offset="1" stopColor={m.mid} />
        </linearGradient>
        <linearGradient id={`${id}-lip`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={m.shine} />
          <stop offset="0.5" stopColor={m.light} />
          <stop offset="1" stopColor={m.dark} />
        </linearGradient>
        <linearGradient id={`${id}-specular`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-star`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={m.shine} />
          <stop offset="1" stopColor={m.mid} />
        </linearGradient>
        <linearGradient id={`${id}-plinth`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a3a40" />
          <stop offset="0.12" stopColor="#1d1d22" />
          <stop offset="1" stopColor="#09090b" />
        </linearGradient>
        <linearGradient id={`${id}-plinthSide`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0.08" />
          <stop offset="0.35" stopColor="#fff" stopOpacity="0.16" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.04" />
        </linearGradient>
        <linearGradient id={`${id}-band`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}-ground`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#000" stopOpacity="0.7" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-halo`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={m.light} stopOpacity="0.16" />
          <stop offset="1" stopColor={m.light} stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${id}-clip`}>
          <path d={CUP} />
          <path d={HANDLE_L} />
          <path d={HANDLE_R} />
          <path d={NECK} />
          <rect x="24.4" y="46.4" width="15.2" height="3.2" rx="1.2" />
          <path d={FOOT} />
          <ellipse cx="32" cy="8" rx="19" ry="3.2" />
        </clipPath>
      </defs>

      {/* Soft warm halo behind the cup and a contact shadow under the plinth. */}
      <ellipse cx="32" cy="24" rx="30" ry="24" fill={ref("halo")} />
      <ellipse cx="32" cy="68.6" rx="22" ry="3.2" fill={ref("ground")} />

      {/* Plinth: black lacquer block with a metal name plate. */}
      <rect x="15" y="57.6" width="34" height="10.4" rx="1.6" fill={ref("plinth")} />
      <rect x="15" y="57.6" width="34" height="10.4" rx="1.6" fill={ref("plinthSide")} />
      <rect x="15.5" y="57.8" width="33" height="0.7" rx="0.35" fill="#fff" opacity="0.22" />
      <rect x="23.5" y="60.6" width="17" height="4.6" rx="0.7" fill={ref("metal")} />
      <rect x="23.5" y="60.6" width="17" height="4.6" rx="0.7" fill="none" stroke={m.shadow} strokeWidth="0.4" opacity="0.7" />
      <rect x="26.5" y="62.5" width="11" height="0.8" rx="0.4" fill={m.shadow} opacity="0.45" />

      {/* Foot, collar, knot and neck. */}
      <path d={FOOT} fill={ref("metal")} />
      <path d="M23 49.4H41L41.6 51.1H22.4Z" fill={m.shine} opacity="0.35" />
      <path d={NECK} fill={ref("metal")} />
      <rect x="24.4" y="46.4" width="15.2" height="3.2" rx="1.2" fill={ref("metal")} />
      <rect x="24.4" y="46.4" width="15.2" height="1" rx="0.5" fill={m.shine} opacity="0.4" />
      <ellipse cx="32" cy="42.6" rx="3.7" ry="1.6" fill={ref("metal")} />

      {/* Handles sit behind the bowl. */}
      <path d={HANDLE_L} fill={ref("metal")} />
      <path d={HANDLE_R} fill={ref("metal")} />

      {/* Bowl with depth shading, a long specular streak and an embossed star. */}
      <path d={CUP} fill={ref("metal")} />
      <path d={CUP} fill={ref("depth")} />
      <path d="M18.6 11C18.2 21.5 20.6 30 25.6 35C22.6 29.6 21.2 21.2 21.6 11Z" fill={ref("specular")} opacity="0.75" />
      <path d="M45.6 12C45.9 20 44.4 27 41 32C43 26.6 44 20 44 12Z" fill="#fff" opacity="0.18" />
      <path d={STAR} fill={m.shadow} opacity="0.55" transform="translate(0.35 0.45)" />
      <path d={STAR} fill={ref("star")} />

      {/* Rim: polished lip around a shaded opening. */}
      <ellipse cx="32" cy="8" rx="19" ry="3.2" fill={ref("lip")} />
      <ellipse cx="32" cy="8.2" rx="16.6" ry="2.2" fill={ref("inside")} />
      <path d="M15.4 8.4C18 10.4 46 10.4 48.6 8.4" fill="none" stroke={m.shine} strokeWidth="0.5" opacity="0.6" />

      {/* Light sweep, clipped to the metal so it never spills onto the background. */}
      <g clipPath={ref("clip")} aria-hidden="true">
        <rect className={styles.sweep} x="26" y="-6" width="12" height="70" fill={ref("band")} />
      </g>
      <g transform="translate(45 6.4)" aria-hidden="true">
        <path
          className={styles.glint}
          d="M0-5L0.9-0.9L5 0L0.9 0.9L0 5L-0.9 0.9L-5 0L-0.9-0.9Z"
          fill="#fff"
        />
      </g>
    </svg>
  );
}
