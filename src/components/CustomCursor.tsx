"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { damping: 25, stiffness: 400 });
  const sy = useSpring(y, { damping: 25, stiffness: 400 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX - 6);
      y.set(e.clientY - 6);
    };
    /* Kage pattern: cursor swells over anything marked data-cursor */
    const over = (e: MouseEvent) => {
      const t = (e.target as HTMLElement)?.closest?.("[data-cursor]");
      el?.classList.toggle("act", !!t);
    };
    let el: HTMLDivElement | null = null;
    // grab after mount
    el = document.getElementById("cursor-dot") as HTMLDivElement | null;

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
    };
  }, [x, y]);

  return (
    <motion.div
      id="cursor-dot"
      className="pointer-events-none fixed top-0 left-0 z-[9998] hidden h-3 w-3 rounded-full border border-white/50 mix-blend-difference md:block"
      style={{ x: sx, y: sy }}
    />
  );
}
