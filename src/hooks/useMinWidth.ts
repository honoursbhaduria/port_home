"use client";
import React from "react";

/** True while the viewport is at least `px` wide (false on the server and the first render). */
export function useMinWidth(px: number) {
  const [matches, setMatches] = React.useState(false);
  React.useEffect(() => {
    const query = window.matchMedia(`(min-width: ${px}px)`);
    const update = () => setMatches(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [px]);
  return matches;
}
