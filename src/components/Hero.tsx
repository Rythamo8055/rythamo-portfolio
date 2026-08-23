"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import dynamic from "next/dynamic";

const HeroSVG = dynamic(() => import("@/components/svg/HeroSVG"), { ssr: false });

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-end overflow-hidden pb-16 md:items-center md:pb-0">
      <HeroSVG />

      {/* Full-bleed content — edge to edge */}
      <div className="relative z-10 w-full px-6 md:px-10 lg:px-16">
        <div className="max-w-none">
          {/* Name — massive, fills the screen */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-[clamp(4rem,14vw,11rem)] font-bold leading-[0.88] tracking-[-0.04em]"
          >
            Rythamo
          </motion.h1>

          {/* Tagline — large, readable */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-6 max-w-2xl text-lg text-muted md:text-xl lg:text-2xl"
          >
            Full-stack developer building things for the web.
          </motion.p>

          {/* Links row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="mt-10 flex flex-wrap items-center gap-8"
          >
            <Link
              href="/projects"
              className="group inline-flex items-center gap-3 text-base font-medium text-foreground transition-colors"
            >
              View work
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" className="transition-transform group-hover:translate-x-1">
                <path d="M2 9h14M10 3l6 6-6 6" />
              </svg>
            </Link>
            <Link
              href="/contact"
              className="text-base text-muted transition-colors hover:text-foreground"
            >
              Get in touch
            </Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="mt-4 text-sm text-dim"
          >
            also known as Rythamo 8055 / Ry
          </motion.p>
        </div>
      </div>
    </section>
  );
}
