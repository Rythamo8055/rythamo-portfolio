"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import dynamic from "next/dynamic";

const ScrollablePath = dynamic(() => import("@/components/svg/ScrollablePath"), { ssr: false });

const skills = [
  { name: "React / Next.js", level: 90 },
  { name: "TypeScript", level: 85 },
  { name: "Node.js", level: 88 },
  { name: "Tailwind CSS", level: 92 },
  { name: "Python", level: 78 },
  { name: "Three.js", level: 70 },
  { name: "Git / Docker", level: 85 },
  { name: "PostgreSQL", level: 75 },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="px-6 py-32" ref={ref}>
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="mb-4 block font-mono text-xs tracking-[0.3em] text-muted uppercase">
            Skills
          </span>
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            What I work with.
          </h2>
        </motion.div>

        {/* Scrollable SVG path */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="mb-20"
        >
          <ScrollablePath />
        </motion.div>

        {/* Skill bars */}
        <div className="grid gap-6 md:grid-cols-2">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.06 }}
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono text-xs tracking-wider text-muted uppercase">
                  {skill.name}
                </span>
                <span className="font-mono text-[10px] text-muted">{skill.level}%</span>
              </div>
              <div className="h-px w-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${skill.level}%` } : {}}
                  transition={{ duration: 1.5, delay: 0.6 + i * 0.08, ease: [0.23, 1, 0.32, 1] }}
                  className="h-px bg-white"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
