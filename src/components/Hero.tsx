"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import dynamic from "next/dynamic";

const HeroSVG = dynamic(() => import("@/components/svg/HeroSVG"), { ssr: false });

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      <HeroSVG />

      <div className="relative z-10 mx-auto w-full max-w-3xl">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-[clamp(2.5rem,8vw,6rem)] font-bold leading-[0.95] tracking-[-0.03em]"
        >
          Rythamo
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-6 max-w-lg text-base leading-relaxed text-muted"
        >
          Full-stack developer. I build things for the web — clean code,
          sharp interfaces, and open source.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mt-10 flex flex-wrap items-center gap-6"
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground underline decoration-white/20 underline-offset-4 transition-colors hover:decoration-white/60"
          >
            View work
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M1 7h12M8 2l5 5-5 5" />
            </svg>
          </Link>
          <Link
            href="/contact"
            className="text-sm text-muted transition-colors hover:text-foreground"
          >
            Get in touch
          </Link>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="mt-4 text-xs text-dim"
        >
          also known as Rythamo 8055 / Ry
        </motion.p>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="absolute -bottom-20 left-0"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <svg width="12" height="24" viewBox="0 0 12 24" fill="none" stroke="#666" strokeWidth="1">
              <line x1="6" y1="0" x2="6" y2="20" />
              <polyline points="1,16 6,22 11,16" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
