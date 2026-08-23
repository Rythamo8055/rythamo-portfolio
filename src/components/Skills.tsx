"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillGroups = [
  {
    category: "Frontend",
    skills: [
      { name: "React", level: 90 },
      { name: "Next.js", level: 88 },
      { name: "TypeScript", level: 85 },
      { name: "Tailwind CSS", level: 92 },
      { name: "Three.js", level: 70 },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", level: 87 },
      { name: "Python", level: 78 },
      { name: "PostgreSQL", level: 75 },
      { name: "REST APIs", level: 90 },
      { name: "GraphQL", level: 72 },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git", level: 90 },
      { name: "Docker", level: 75 },
      { name: "Linux", level: 82 },
      { name: "CI/CD", level: 78 },
      { name: "Vercel", level: 88 },
    ],
  },
];

const orbitSkills = [
  "React", "Next.js", "TypeScript", "Node.js",
  "Python", "Tailwind", "Git", "Docker",
];

function SkillBar({
  name,
  level,
  delay,
  isInView,
}: {
  name: string;
  level: number;
  delay: number;
  isInView: boolean;
}) {
  return (
    <div className="mb-4">
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-sm font-medium">{name}</span>
        <span className="text-xs text-accent-light">{level}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-border">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{
            duration: 1.2,
            delay,
            ease: [0.23, 1, 0.32, 1],
          }}
          className="h-full rounded-full bg-gradient-to-r from-accent to-accent-light"
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative px-6 py-32" ref={ref}>
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="mb-4 block text-sm font-medium tracking-widest text-accent-light uppercase">
            Expertise
          </span>
          <h2 className="mb-6 text-4xl font-bold md:text-5xl">
            <span className="gradient-text">Skills</span> &amp; Technologies
          </h2>
          <p className="max-w-2xl text-lg text-muted">
            Technologies I use to bring ideas to life.
          </p>
        </motion.div>

        {/* Orbit visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto mb-20 flex h-[320px] w-[320px] items-center justify-center"
        >
          {/* Center */}
          <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border border-accent/30 bg-accent/10 backdrop-blur-sm">
            <span className="text-2xl font-bold gradient-text">Ry</span>
          </div>

          {/* Orbit ring */}
          <div className="absolute inset-0 rounded-full border border-accent/10" />

          {/* Orbiting skills */}
          {orbitSkills.map((skill, i) => (
            <div
              key={skill}
              className="orbit-item absolute"
              style={{
                animationDuration: `${20 + i * 2}s`,
              }}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-xs font-medium text-muted backdrop-blur-sm transition-colors hover:border-accent/50 hover:text-accent-light">
                {skill.slice(0, 2)}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Skill bars */}
        <div className="grid gap-10 md:grid-cols-3">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + gi * 0.15 }}
            >
              <h3 className="mb-6 text-sm font-semibold tracking-widest text-accent-light uppercase">
                {group.category}
              </h3>
              {group.skills.map((skill, si) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={0.5 + gi * 0.15 + si * 0.08}
                  isInView={isInView}
                />
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
