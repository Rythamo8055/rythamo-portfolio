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
    <section className="px-6 py-24 md:px-10 md:py-32 lg:px-16" ref={ref}>
      <div className="mx-auto max-w-7xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl"
        >
          Skills
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-4 max-w-lg text-lg text-muted"
        >
          Technologies I use to build things.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="my-12 md:my-16"
        >
          <ScrollablePath />
        </motion.div>

        <div className="grid gap-x-16 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.05 }}
            >
              <div className="mb-2 flex items-baseline justify-between">
                <span className="text-base">{skill.name}</span>
                <span className="text-sm text-dim">{skill.level}%</span>
              </div>
              <div className="h-px w-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${skill.level}%` } : {}}
                  transition={{ duration: 1.2, delay: 0.4 + i * 0.06, ease: [0.23, 1, 0.32, 1] }}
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
