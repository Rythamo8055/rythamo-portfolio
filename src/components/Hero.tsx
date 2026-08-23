"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import dynamic from "next/dynamic";

const HeroSVG = dynamic(() => import("@/components/svg/HeroSVG"), {
  ssr: false,
});

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <HeroSVG />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-8 font-mono text-xs tracking-[0.3em] text-muted uppercase"
        >
          Developer / Creator / Rythamo
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mb-4 text-[clamp(4rem,15vw,12rem)] font-bold leading-[0.85] tracking-tighter text-foreground"
        >
          RYTHAMO
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="mb-12 font-mono text-sm text-muted"
        >
          also known as rythamo 8055 / ry
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="flex flex-wrap items-center justify-center gap-6"
        >
          <Link
            href="/projects"
            className="border border-white px-8 py-3 text-xs font-medium tracking-widest uppercase text-white transition-all hover:bg-white hover:text-black"
          >
            Work
          </Link>
          <Link
            href="/contact"
            className="px-8 py-3 text-xs font-medium tracking-widest uppercase text-muted transition-colors hover:text-white"
          >
            Contact
          </Link>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-3"
          >
            <span className="font-mono text-[10px] tracking-widest text-muted uppercase">
              Scroll
            </span>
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
