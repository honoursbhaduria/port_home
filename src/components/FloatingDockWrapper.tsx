"use client";
import React from "react";
import { FloatingDock } from "@/components/ui/floating-dock";
import {
  IconBrandGithub,
  IconBrandGmail,
  IconBrandLinkedin,
  IconBrandX,
} from "@tabler/icons-react";
import { motion, AnimatePresence } from "framer-motion";

// True when the visitor has scrolled to (or near) the end of the page, on any page.
function useNearPageBottom(offset: number) {
  const [near, setNear] = React.useState(false);
  React.useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const { scrollHeight } = document.documentElement;
      setNear(window.innerHeight + window.scrollY >= scrollHeight - offset);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // Page height changes as images, videos and the GitHub graph load.
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
    };
  }, [offset]);
  return near;
}

export function FloatingDockWrapper() {
  const links = [
    {
      title: "Twitter",
      icon: (
        <IconBrandX className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "https://x.com/__Honours__",
    },
    {
      title: "GitHub",
      icon: (
        <IconBrandGithub className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "https://github.com/Honoursbhaduria",
    },
    {
      title: "LinkedIn",
      icon: (
        <IconBrandLinkedin className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "https://www.linkedin.com/in/honours-bhadauria-49714a326/",
    },
    {
      title: "Email",
      icon: (
        <IconBrandGmail className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "mailto:honoursbhadauria@gmail.com",
    },
  ];

  const atBottom = useNearPageBottom(160);
  return (
    <AnimatePresence>
      {!atBottom && (
        <motion.div
          className="fixed bottom-6 right-6  md:right-1/2 md:translate-x-1/2 z-50"
          key="dock"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          <FloatingDock items={links} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
