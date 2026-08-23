"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const projects = [
  { title: "Portfolio", desc: "This site. Next.js, SVG art, scroll animations.", tags: ["Next.js", "SVG", "Motion"] },
  { title: "DevFlow", desc: "CLI tool that automates dev workflows. Published to npm.", tags: ["Node.js", "CLI"] },
  { title: "Synthwave Radio", desc: "Web audio player with real-time visualization.", tags: ["React", "Web Audio"] },
  { title: "CloudSync", desc: "P2P file sync with end-to-end encryption.", tags: ["WebRTC", "E2E"] },
  { title: "PixelForge", desc: "AI image editor with smart upscaling.", tags: ["Python", "AI/ML"] },
  { title: "DataPulse", desc: "Real-time analytics dashboard with streaming data.", tags: ["React", "D3.js"] },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="px-6 py-24 md:px-10 md:py-32 lg:px-16" ref={ref}>
      <div className="mx-auto max-w-7xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl"
        >
          Selected work
        </motion.h2>

        <div className="mt-10 md:mt-14">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.06 }}
              className="group border-t border-white/10 py-8 md:py-10"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                <div className="flex-1">
                  <h3 className="text-xl font-bold tracking-tight md:text-2xl">
                    {p.title}
                  </h3>
                  <p className="mt-2 max-w-lg text-base text-muted">{p.desc}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 px-3 py-1 text-xs text-dim"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
          <div className="border-t border-white/10" />
        </div>
      </div>
    </section>
  );
}
