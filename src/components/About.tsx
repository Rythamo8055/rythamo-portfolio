"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "50+", label: "Projects Built" },
  { value: "1K+", label: "GitHub Contributions" },
  { value: "3+", label: "Years Coding" },
  { value: "10+", label: "Technologies" },
];

const timeline = [
  {
    year: "2021",
    title: "Started Coding",
    description: "Wrote my first line of code and fell in love with building things.",
  },
  {
    year: "2022",
    title: "Full-Stack Journey",
    description: "Dove deep into React, Node.js, and modern web development.",
  },
  {
    year: "2023",
    title: "Open Source",
    description: "Started contributing to open source projects and building tools.",
  },
  {
    year: "2024",
    title: "Creative Coding",
    description: "Exploring Three.js, generative art, and interactive experiences.",
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative px-6 py-32" ref={ref}>
      {/* Section header */}
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="mb-4 block text-sm font-medium tracking-widest text-accent-light uppercase">
            About
          </span>
          <h2 className="mb-6 text-4xl font-bold md:text-5xl">
            The person behind{" "}
            <span className="gradient-text">Rythamo</span>
          </h2>
          <p className="mb-16 max-w-2xl text-lg text-muted leading-relaxed">
            Developer, creator, and relentless tinkerer. I turn caffeine into
            code and ideas into reality. Also known as{" "}
            <span className="font-semibold text-foreground">Rythamo 8055</span>{" "}
            or simply <span className="font-semibold text-foreground">Ry</span>.
          </p>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-20 grid grid-cols-2 gap-6 md:grid-cols-4"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className="rounded-2xl border border-border bg-card p-6 text-center glow-sm"
            >
              <div className="mb-1 text-3xl font-bold gradient-text md:text-4xl">
                {stat.value}
              </div>
              <div className="text-sm text-muted">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-accent/50 via-accent/20 to-transparent md:left-1/2" />

          {timeline.map((item, i) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + i * 0.15 }}
              className={`relative mb-12 flex items-center ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              } flex-col md:gap-8`}
            >
              {/* Dot on timeline */}
              <div className="absolute left-4 h-3 w-3 rounded-full border-2 border-accent bg-background md:left-1/2 md:-translate-x-1/2" />

              {/* Content card */}
              <div
                className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${
                  i % 2 === 0 ? "md:text-right md:pr-8" : "md:text-left md:pl-8"
                }`}
              >
                <span className="mb-1 block text-sm font-bold text-accent-light">
                  {item.year}
                </span>
                <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
                <p className="text-sm text-muted">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
