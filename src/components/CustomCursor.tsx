"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springConfig = { damping: 25, stiffness: 400 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 12);
      cursorY.set(e.clientY - 12);
    };
    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, [cursorX, cursorY]);

  return (
    <>
      <motion.div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[9998] hidden h-6 w-6 rounded-full border-2 border-accent bg-accent/20 mix-blend-difference md:block"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
      />
      <style>{`@media (pointer: coarse) { [data-cursor] { display: none !important; } }`}</style>
    </>
  );
}
