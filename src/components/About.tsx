"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const timeline = [
  { year: "2021", text: "First line of code" },
  { year: "2022", text: "Full-stack obsession" },
  { year: "2023", text: "Open source contributor" },
  { year: "2024", text: "Creative coding + Three.js" },
];

const stats = [
  { n: "50+", l: "Projects" },
  { n: "1K+", l: "Commits" },
  { n: "3+", l: "Years" },
  { n: "10+", l: "Tech" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative px-6 py-32" ref={ref}>
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8 }}
              className="mb-4 block font-mono text-xs tracking-[0.3em] text-muted uppercase"
            >
              About
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mb-8 text-4xl font-bold leading-tight tracking-tight md:text-5xl"
            >
              The person
              <br />
              behind the name.
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-12 space-y-4 text-sm leading-relaxed text-muted"
            >
              <p>
                Developer. Creator. Relentless tinkerer. I turn ideas into
                things that exist on the internet.
              </p>
              <p>
                I care about clean code, sharp interfaces, and things that
                just work. When I am not shipping code, I am exploring new
                tech and contributing to open source.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="grid grid-cols-4 gap-4 border-t border-white/10 pt-8"
            >
              {stats.map((s) => (
                <div key={s.l}>
                  <div className="text-2xl font-bold md:text-3xl">{s.n}</div>
                  <div className="mt-1 font-mono text-[10px] tracking-wider text-muted uppercase">
                    {s.l}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative border-l border-white/10 pl-8"
          >
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + i * 0.15 }}
                className="relative mb-10 last:mb-0"
              >
                <div className="absolute -left-[33px] top-1 h-2 w-2 rounded-full bg-white" />
                <span className="font-mono text-xs tracking-wider text-muted">
                  {item.year}
                </span>
                <p className="mt-1 text-sm">{item.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
