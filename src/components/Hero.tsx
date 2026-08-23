"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden px-6">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/5 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <p className="mb-4 text-sm font-medium tracking-widest text-accent-light uppercase opacity-0 animate-fade-in">
          Developer &middot; Creator &middot; Technologist
        </p>

        <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight md:text-7xl opacity-0 animate-fade-in animate-delay-100">
          Hi, I&apos;m{" "}
          <span className="gradient-text">Rythamo</span>
        </h1>

        <p className="mb-10 text-lg leading-relaxed text-muted md:text-xl opacity-0 animate-fade-in animate-delay-200">
          I build things for the web. Full-stack developer passionate about
          clean code, creative interfaces, and open source. Also known as{" "}
          <span className="font-semibold text-foreground">Rythamo 8055</span> or
          simply <span className="font-semibold text-foreground">Ry</span>.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 opacity-0 animate-fade-in animate-delay-300">
          <Link
            href="/projects"
            className="rounded-xl bg-accent px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-accent-light hover:shadow-lg hover:shadow-accent/20"
          >
            View Projects
          </Link>
          <Link
            href="/contact"
            className="rounded-xl border border-border px-8 py-3.5 text-sm font-semibold text-foreground transition-all hover:border-accent-light hover:text-accent-light"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </section>
  );
}
