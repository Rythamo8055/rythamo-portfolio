import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Projects by Rythamo",
  description:
    "Explore projects built by Rythamo (Rythamo 8055) — full-stack web applications, open-source tools, and creative experiments.",
  alternates: {
    canonical: "https://rythamo.vercel.app/projects",
  },
};

const projects = [
  {
    title: "Portfolio Website",
    description:
      "This very site — built with Next.js, Three.js, and Framer Motion. Featuring particle animations, scroll effects, and a custom design system.",
    tags: ["Next.js", "Three.js", "Framer Motion", "Tailwind"],
    color: "from-violet-500/20 to-purple-500/20",
  },
  {
    title: "DevFlow CLI",
    description:
      "A developer productivity tool that automates repetitive workflows. Built with Node.js and published to npm.",
    tags: ["Node.js", "CLI", "npm"],
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    title: "Synthwave Radio",
    description:
      "A web-based music player with real-time audio visualization using Web Audio API and Canvas.",
    tags: ["React", "Web Audio", "Canvas"],
    color: "from-pink-500/20 to-rose-500/20",
  },
  {
    title: "CloudSync",
    description:
      "Real-time file synchronization tool with end-to-end encryption. P2P architecture with WebRTC.",
    tags: ["WebRTC", "Encryption", "P2P"],
    color: "from-emerald-500/20 to-teal-500/20",
  },
  {
    title: "PixelForge",
    description:
      "AI-powered image editor with smart upscaling, style transfer, and batch processing capabilities.",
    tags: ["Python", "FastAPI", "AI/ML"],
    color: "from-orange-500/20 to-amber-500/20",
  },
  {
    title: "DataPulse",
    description:
      "Interactive analytics dashboard with real-time data streaming, custom charts, and team collaboration.",
    tags: ["React", "D3.js", "WebSocket"],
    color: "from-indigo-500/20 to-blue-500/20",
  },
];

export default function ProjectsPage() {
  return (
    <section className="px-6 py-32">
      <div className="mx-auto max-w-5xl">
        <span className="mb-4 block text-sm font-medium tracking-widest text-accent-light uppercase">
          Work
        </span>
        <h1 className="mb-6 text-4xl font-bold md:text-5xl">
          All <span className="gradient-text">Projects</span>
        </h1>
        <p className="mb-16 max-w-2xl text-lg text-muted">
          Every project I&apos;ve built, contributed to, or iterated on.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-accent/30 hover:shadow-xl hover:shadow-accent/5"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
              />
              <div className="relative z-10">
                <div className="mb-4 flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-accent/50" />
                  <div className="h-3 w-3 rounded-full bg-accent/30" />
                  <div className="h-3 w-3 rounded-full bg-accent/20" />
                </div>
                <h2 className="mb-3 text-xl font-bold transition-colors group-hover:text-accent-light">
                  {project.title}
                </h2>
                <p className="mb-6 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent-light"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
