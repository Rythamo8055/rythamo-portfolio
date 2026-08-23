"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import dynamic from "next/dynamic";

const HeroSVG = dynamic(() => import("@/components/svg/HeroSVG"), { ssr: false });

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  /* Kage hero-exit choreography: art blurs out first and fastest,
     each content piece follows in its own window */
  const artOpacity = useTransform(scrollYProgress, [0, 0.22], [1, 0]);
  const artBlur = useTransform(scrollYProgress, [0, 0.22], [0, 12]);
  const artFilter = useTransform(artBlur, (b) => `blur(${b.toFixed(1)}px)`);

  const nameOpacity = useTransform(scrollYProgress, [0.05, 0.35], [1, 0]);

  const tagOpacity = useTransform(scrollYProgress, [0.15, 0.45], [1, 0]);
  const tagShift = useTransform(scrollYProgress, [0.15, 0.45], [0, 14]);

  const linksOpacity = useTransform(scrollYProgress, [0.25, 0.55], [1, 0]);
  const linksShift = useTransform(scrollYProgress, [0.25, 0.55], [0, 14]);

  const akaOpacity = useTransform(scrollYProgress, [0.35, 0.65], [1, 0]);
  const akaShift = useTransform(scrollYProgress, [0.35, 0.65], [0, 14]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen items-end overflow-hidden pb-16 md:items-center md:pb-0"
    >
      <motion.div style={{ opacity: artOpacity, filter: artFilter }} aria-hidden="true">
        <HeroSVG />
      </motion.div>

      <div className="relative z-10 w-full px-6 md:px-10 lg:px-16">
        <div className="max-w-none">
          <motion.h1
            initial={{ opacity: 1 }}
            style={{ opacity: nameOpacity }}
            className="text-[clamp(4rem,14vw,11rem)] font-bold leading-[0.88] tracking-[-0.04em]"
          >
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] as any }}
                className="block will-change-transform"
              >
                Rythamo
              </motion.span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            style={{ opacity: tagOpacity, y: tagShift }}
            className="mt-6 max-w-2xl text-lg text-muted md:text-xl lg:text-2xl"
          >
            Full-stack developer building things for the web.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            style={{ opacity: linksOpacity, y: linksShift }}
            className="mt-10 flex flex-wrap items-center gap-8"
          >
            <Link
              href="/projects"
              data-cursor
              className="group inline-flex items-center gap-3 text-base font-medium text-foreground transition-colors"
            >
              View work
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" className="transition-transform group-hover:translate-x-1">
                <path d="M2 9h14M10 3l6 6-6 6" />
              </svg>
            </Link>
            <Link
              href="/contact"
              data-cursor
              className="text-base text-muted transition-colors hover:text-foreground"
            >
              Get in touch
            </Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            style={{ opacity: akaOpacity, y: akaShift }}
            className="mt-4 text-sm text-dim"
          >
            also known as Rythamo 8055 / Ry
          </motion.p>
        </div>
      </div>
    </section>
  );
}
