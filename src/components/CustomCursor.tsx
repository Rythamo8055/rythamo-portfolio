"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const config = { damping: 25, stiffness: 400 };
  const sx = useSpring(x, config);
  const sy = useSpring(y, config);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX - 8);
      y.set(e.clientY - 8);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-[9998] hidden h-4 w-4 rounded-full border border-white mix-blend-difference md:block"
      style={{ x: sx, y: sy }}
    />
  );
}
