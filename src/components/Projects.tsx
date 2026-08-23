"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const projects = [
  {
    title: "Portfolio",
    desc: "This site. Next.js, SVG art, scroll animations.",
    tags: ["Next.js", "SVG", "Motion"],
  },
  {
    title: "DevFlow",
    desc: "CLI tool that automates dev workflows. Published to npm.",
    tags: ["Node.js", "CLI"],
  },
  {
    title: "Synthwave Radio",
    desc: "Web audio player with real-time visualization.",
    tags: ["React", "Web Audio"],
  },
  {
    title: "CloudSync",
    desc: "P2P file sync with end-to-end encryption.",
    tags: ["WebRTC", "E2E"],
  },
  {
    title: "PixelForge",
    desc: "AI image editor with smart upscaling.",
    tags: ["Python", "AI/ML"],
  },
  {
    title: "DataPulse",
    desc: "Real-time analytics dashboard with streaming data.",
    tags: ["React", "D3.js"],
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="px-6 py-32" ref={ref}>
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="mb-4 block font-mono text-xs tracking-[0.3em] text-muted uppercase">
            Work
          </span>
          <h2 className="mb-16 text-4xl font-bold tracking-tight md:text-5xl">
            Selected projects.
          </h2>
        </motion.div>

        <div className="space-y-0">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              className="group border-t border-border py-8 transition-colors hover:border-white/20"
            >
              <div className="flex items-start justify-between gap-8">
                <div className="flex-1">
                  <div className="mb-2 flex items-center gap-3">
                    <span className="font-mono text-xs text-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-lg font-bold tracking-tight transition-colors group-hover:text-white">
                      {p.title}
                    </h3>
                  </div>
                  <p className="ml-8 text-sm text-muted">{p.desc}</p>
                </div>
                <div className="hidden gap-2 md:flex">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="border border-white/10 px-2 py-1 font-mono text-[10px] tracking-wider text-muted uppercase"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="hidden text-muted transition-colors group-hover:text-white md:block">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M4 12L12 4M12 4H6M12 4v6" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
          <div className="border-t border-border" />
        </div>
      </div>
    </section>
  );
}
