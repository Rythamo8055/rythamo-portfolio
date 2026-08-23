"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import dynamic from "next/dynamic";

const HeroBackground = dynamic(
  () => import("@/components/three/HeroBackground"),
  { ssr: false }
);

const roles = ["Developer", "Creator", "Open Source Contributor", "Rythamo 8055"];
const roleIndex = { current: 0 };

function TypewriterRole() {
  return (
    <span className="typing-cursor text-accent-light font-semibold">
      {roles[0]}
    </span>
  );
}

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Three.js Background */}
      <HeroBackground />

      {/* Radial gradient overlay */}
      <div className="pointer-events-none absolute inset-0 z-[1]">
        <div className="absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/5 blur-[150px]" />
        <div className="absolute bottom-0 left-0 h-[400px] w-full bg-gradient-to-t from-background to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-2 backdrop-blur-sm"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
          <span className="text-xs font-medium text-muted">
            Available for opportunities
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mb-6 text-6xl font-bold leading-[1.1] tracking-tight md:text-8xl lg:text-9xl"
        >
          <span className="text-foreground">I&apos;m </span>
          <span className="gradient-text text-glow">Rythamo</span>
        </motion.h1>

        {/* Role typewriter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mb-8 text-xl md:text-2xl"
        >
          <TypewriterRole />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mx-auto mb-12 max-w-2xl text-lg leading-relaxed text-muted"
        >
          Crafting digital experiences with clean code and creative vision.
          Full-stack developer, open source advocate, and builder of things
          that matter.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/projects"
            className="magnetic-btn group relative overflow-hidden rounded-2xl bg-accent px-8 py-4 text-sm font-semibold text-white transition-all hover:shadow-lg hover:shadow-accent/30"
          >
            <span className="relative z-10">View Projects</span>
            <div className="absolute inset-0 bg-gradient-to-r from-accent-light to-accent opacity-0 transition-opacity group-hover:opacity-100" />
          </Link>
          <Link
            href="/contact"
            className="magnetic-btn rounded-2xl border border-border bg-card/50 px-8 py-4 text-sm font-semibold text-foreground backdrop-blur-sm transition-all hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10"
          >
            Get in Touch
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-xs text-muted">Scroll</span>
            <div className="h-10 w-6 rounded-full border-2 border-muted/30 p-1">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="h-2 w-1.5 mx-auto rounded-full bg-accent"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
