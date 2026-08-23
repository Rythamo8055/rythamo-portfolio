"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const words = [
  "React", "Next.js", "TypeScript", "Node.js", "Three.js",
  "Tailwind", "Python", "GraphQL", "Docker", "Open Source",
  "Creative Coding", "Web Dev", "UI/UX", "Full Stack",
];

export default function Marquee() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="overflow-hidden border-y border-white/5 py-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
        className="flex"
      >
        <div className="animate-marquee flex shrink-0 gap-8 whitespace-nowrap">
          {[...words, ...words].map((word, i) => (
            <span
              key={i}
              className="text-xs tracking-widest text-dim uppercase transition-colors hover:text-white/30"
            >
              {word}
            </span>
          ))}
        </div>
        <div className="animate-marquee flex shrink-0 gap-8 whitespace-nowrap" aria-hidden>
          {[...words, ...words].map((word, i) => (
            <span
              key={i}
              className="text-xs tracking-widest text-dim uppercase transition-colors hover:text-white/30"
            >
              {word}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
