"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import dynamic from "next/dynamic";

const AbstractOrb = dynamic(() => import("@/components/svg/AbstractOrb"), { ssr: false });

const timeline = [
  { year: "2021", text: "First line of code" },
  { year: "2022", text: "Full-stack obsession" },
  { year: "2023", text: "Open source contributor" },
  { year: "2024", text: "Creative coding and Three.js" },
];

const stats = [
  { n: "50+", l: "Projects" },
  { n: "1K+", l: "Commits" },
  { n: "3+", l: "Years" },
  { n: "10+", l: "Tools" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="px-6 py-24 md:px-10 md:py-32 lg:px-16" ref={ref}>
      <div className="mx-auto max-w-7xl">
        {/* Poster layout — heading takes full width */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl"
        >
          About me
        </motion.h2>

        <div className="mt-10 grid gap-12 lg:mt-16 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          {/* Left: text — large, readable */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="max-w-xl space-y-5 text-lg leading-[1.8] text-muted"
            >
              <p>
                Developer, creator, and relentless tinkerer. I turn ideas
                into things that exist on the internet.
              </p>
              <p>
                I care about clean code, sharp interfaces, and things that
                just work. When I am not shipping code, I explore new tech
                and contribute to open source.
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-4"
            >
              {stats.map((s) => (
                <div key={s.l}>
                  <div className="text-3xl font-bold md:text-4xl">{s.n}</div>
                  <div className="mt-1 text-sm text-dim">{s.l}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: orb + timeline */}
          <div className="flex flex-col items-center gap-10 lg:items-start">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <AbstractOrb />
            </motion.div>

            <div className="w-full max-w-sm">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: 15 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  className="flex items-baseline gap-5 border-t border-white/10 py-5"
                >
                  <span className="text-sm text-dim">{item.year}</span>
                  <span className="text-base">{item.text}</span>
                </motion.div>
              ))}
              <div className="border-t border-white/10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
