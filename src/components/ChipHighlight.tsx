"use client";
import React from "react";
import { motion } from "framer-motion";

/**
 * The white highlight behind the selected chip. Within a row it slides between chips (shared
 * layoutId); when the selection moves to another row it fades and scales in instead, because a
 * diagonal slide across rows reads as a jump.
 */
export default function ChipHighlight({
  layoutId,
  slide,
  className,
}: {
  layoutId: string;
  slide: boolean;
  className: string;
}) {
  // Always keep the shared layoutId so the next in-row move can slide from here. On a row change
  // the layout move is instant and the highlight fades and scales in instead.
  return (
    <motion.span
      layoutId={layoutId}
      className={className}
      initial={slide ? false : { opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={
        slide
          ? { type: "spring", stiffness: 380, damping: 30 }
          : { layout: { duration: 0 }, default: { duration: 0.26, ease: [0.22, 1, 0.36, 1] } }
      }
    />
  );
}

/** Remembers the previous selection so a component can tell whether the new one is in the same row. */
export function usePrevious<T>(value: T) {
  const ref = React.useRef(value);
  const previous = ref.current;
  React.useEffect(() => {
    ref.current = value;
  }, [value]);
  return previous;
}
