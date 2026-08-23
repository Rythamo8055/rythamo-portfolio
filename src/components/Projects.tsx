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
    <section className="px-6 py-24 md:py-32" ref={ref}>
      <div className="mx-auto max-w-5xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold tracking-tight md:text-4xl"
        >
          Selected work
        </motion.h2>

        <div className="mt-10">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.06 }}
              className="group border-t border-white/10 py-6 md:py-8"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                <div className="flex-1">
                  <h3 className="text-base font-bold tracking-tight md:text-lg">
                    {p.title}
                  </h3>
                  <p className="mt-1 max-w-md text-sm text-muted">{p.desc}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] text-dim"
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
