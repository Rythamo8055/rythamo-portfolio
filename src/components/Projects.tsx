"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Link from "next/link";

const projects = [
  {
    title: "Portfolio Website",
    description:
      "This very site — built with Next.js, Three.js, and Framer Motion. Featuring particle animations, scroll effects, and a custom design system.",
    tags: ["Next.js", "Three.js", "Framer Motion", "Tailwind"],
    href: "#",
    color: "from-violet-500/20 to-purple-500/20",
  },
  {
    title: "DevFlow CLI",
    description:
      "A developer productivity tool that automates repetitive workflows. Built with Node.js and published to npm.",
    tags: ["Node.js", "CLI", "npm"],
    href: "#",
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    title: "Synthwave Radio",
    description:
      "A web-based music player with real-time audio visualization using Web Audio API and Canvas.",
    tags: ["React", "Web Audio", "Canvas"],
    href: "#",
    color: "from-pink-500/20 to-rose-500/20",
  },
  {
    title: "CloudSync",
    description:
      "Real-time file synchronization tool with end-to-end encryption. P2P architecture with WebRTC.",
    tags: ["WebRTC", "Encryption", "P2P"],
    href: "#",
    color: "from-emerald-500/20 to-teal-500/20",
  },
  {
    title: "PixelForge",
    description:
      "AI-powered image editor with smart upscaling, style transfer, and batch processing capabilities.",
    tags: ["Python", "FastAPI", "AI/ML"],
    href: "#",
    color: "from-orange-500/20 to-amber-500/20",
  },
  {
    title: "DataPulse",
    description:
      "Interactive analytics dashboard with real-time data streaming, custom charts, and team collaboration.",
    tags: ["React", "D3.js", "WebSocket"],
    href: "#",
    color: "from-indigo-500/20 to-blue-500/20",
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 20,
    });
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setMousePos({ x: 0, y: 0 });
      }}
      className="group relative"
    >
      <div
        className="card-3d h-full"
        style={{
          transform: isHovered
            ? `perspective(1000px) rotateY(${mousePos.x * 0.5}deg) rotateX(${-mousePos.y * 0.5}deg)`
            : "perspective(1000px) rotateY(0deg) rotateX(0deg)",
          transition: "transform 0.15s ease-out",
        }}
      >
        <div className="relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 group-hover:border-accent/30 group-hover:shadow-xl group-hover:shadow-accent/5">
          {/* Gradient overlay on hover */}
          <div
            className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
          />

          {/* Shine effect */}
          <div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: `radial-gradient(300px circle at ${mousePos.x * 5 + 50}% ${mousePos.y * 5 + 50}%, rgba(124, 58, 237, 0.1), transparent 60%)`,
            }}
          />

          <div className="relative z-10">
            <div className="mb-4 flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-accent/50" />
              <div className="h-3 w-3 rounded-full bg-accent/30" />
              <div className="h-3 w-3 rounded-full bg-accent/20" />
            </div>

            <h3 className="mb-3 text-xl font-bold transition-colors group-hover:text-accent-light">
              {project.title}
            </h3>
            <p className="mb-6 text-sm leading-relaxed text-muted">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent-light backdrop-blur-sm"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-2 text-sm font-medium text-accent-light opacity-0 transition-all duration-300 group-hover:opacity-100">
              <span>View Project</span>
              <span className="transition-transform group-hover:translate-x-1">
                &rarr;
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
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
            Work
          </span>
          <h2 className="mb-6 text-4xl font-bold md:text-5xl">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="max-w-2xl text-lg text-muted">
            A selection of things I&apos;ve built, contributed to, and iterated on.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 text-center"
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/50 px-6 py-3 text-sm font-medium text-foreground transition-all hover:border-accent/50 hover:text-accent-light"
          >
            View All Projects
            <span>&rarr;</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
