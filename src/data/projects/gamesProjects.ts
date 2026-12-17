import { ProjectType } from "@/types";

export const gamesProjects: ProjectType[] = [
  {
    image: "/projects/games/aerie.png",
    video: "/projects/games/aerie.mp4",
    title: "AERIE – Endless 3D Flight",
    tags: [],
    description:
      "Endless 3D flight game in the browser with 4 modes, 9 riders and 9 routes across 8 biomes. Runs a 120 Hz fixed-step simulation with interpolated rendering, generates terrain in a Web Worker, and hosts online races for up to 4 players over WebRTC data channels with relay fallback. Blender LODs cut triangles per frame by 59% (~1.7M to ~0.7M) to hold an ~11 ms GPU budget.",
    status: "Completed",
    isUpdatingConstantly: true,
    technologies: ["Three.js", "JavaScript", "Vite", "WebGL", "WebRTC"],
    liveLink: "https://aerie-flight-jet.vercel.app/",
  },
  {
    image: "/projects/games/blastkart-arena.png",
    video: "/projects/games/blastkart-arena.mp4",
    title: "Blastkart Arena – Multiplayer Kart Combat",
    tags: ["fullstack"],
    description:
      "Solo-built browser kart-combat game in TypeScript and Three.js: Free-for-All, Team Battle, Capture the Core and 6 more modes across 8 arenas, solo vs bots or online in rooms of up to 8v8. Node WebSocket server runs the match clock, scoring and first-claim crate pickups at 20 Hz, with adaptive snapshot interpolation and dead reckoning on the client, per-socket rate limits and IP caps, and scrypt-hashed accounts on Postgres.",
    status: "Completed",
    isUpdatingConstantly: true,
    technologies: [
      "Three.js",
      "TypeScript",
      "Vite",
      "Node.js",
      "WebSockets",
      "PostgreSQL",
    ],
    liveLink: "https://smash-orpin-theta.vercel.app/",
    repoLink: "https://github.com/honoursbhaduria/blastkart",
  },
];
