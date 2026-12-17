/**
 * On touch screens, plays the preview video nearest the middle of the screen once scrolling
 * settles. Only observes (IntersectionObserver + a passive scroll listener), never scrolls or
 * blocks, so it cannot interrupt the user's scroll.
 */

type Player = { play: () => void; stop: () => void };

/** Wait this long after the last scroll before loading a video, so a fling never stutters. */
const SETTLE_MS = 220;

const players = new Map<Element, Player>();
const inBand = new Set<Element>();
/** Previews the user stopped with a tap: left alone until they scroll out of the middle band. */
const dismissed = new Set<Element>();
let observer: IntersectionObserver | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
let current: Element | null = null;

export function autoplayEnabled() {
  if (typeof window === "undefined") return false;
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return (
    window.matchMedia("(hover: none) and (pointer: coarse)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !connection?.saveData
  );
}

function pick() {
  timer = undefined;
  window.removeEventListener("scroll", schedule);
  const middle = window.innerHeight / 2;
  let best: Element | null = null;
  let bestDistance = Infinity;
  for (const element of inBand) {
    if (dismissed.has(element)) continue;
    const box = element.getBoundingClientRect();
    const distance = Math.abs(box.top + box.height / 2 - middle);
    if (distance < bestDistance) {
      bestDistance = distance;
      best = element;
    }
  }
  if (best === current) return;
  if (current) players.get(current)?.stop();
  current = best;
  if (best) players.get(best)?.play();
}

function schedule() {
  clearTimeout(timer);
  timer = setTimeout(pick, SETTLE_MS);
  // Keep pushing the timer back while the user is still scrolling.
  window.addEventListener("scroll", schedule, { passive: true });
}

function getObserver() {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) inBand.add(entry.target);
        else {
          inBand.delete(entry.target);
          dismissed.delete(entry.target);
        }
      }
      schedule();
    },
    // Only the middle 40% of the screen counts as "being looked at".
    { rootMargin: "-30% 0px -30% 0px" },
  );
  return observer;
}

export function registerAutoplay(element: Element, player: Player) {
  players.set(element, player);
  getObserver().observe(element);
  return () => {
    observer?.unobserve(element);
    players.delete(element);
    inBand.delete(element);
    dismissed.delete(element);
    if (current === element) current = null;
  };
}

/** The user tapped this preview to stop it: don't restart it until they scroll away. */
export function dismissAutoplay(element: Element) {
  dismissed.add(element);
  if (current === element) current = null;
}

/** The user started a preview by hand: it becomes the one playing. */
export function claimAutoplay(element: Element) {
  if (current && current !== element) players.get(current)?.stop();
  current = element;
}
