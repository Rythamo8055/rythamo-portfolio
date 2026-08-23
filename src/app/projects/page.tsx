import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects by Rythamo",
  description:
    "Explore projects built by Rythamo (Rythamo 8055) — full-stack web applications, open-source tools, and creative experiments.",
  alternates: { canonical: "https://rythamo.vercel.app/projects" },
};

const projects = [
  { title: "Portfolio", desc: "This site. Next.js, SVG art, scroll animations.", tags: ["Next.js", "SVG", "Motion"] },
  { title: "DevFlow", desc: "CLI tool that automates dev workflows. Published to npm.", tags: ["Node.js", "CLI"] },
  { title: "Synthwave Radio", desc: "Web audio player with real-time visualization.", tags: ["React", "Web Audio"] },
  { title: "CloudSync", desc: "P2P file sync with end-to-end encryption.", tags: ["WebRTC", "E2E"] },
  { title: "PixelForge", desc: "AI image editor with smart upscaling.", tags: ["Python", "AI/ML"] },
  { title: "DataPulse", desc: "Real-time analytics dashboard with streaming data.", tags: ["React", "D3.js"] },
];

export default function ProjectsPage() {
  return (
    <section className="px-6 py-32">
      <div className="mx-auto max-w-5xl">
        <span className="mb-4 block font-mono text-xs tracking-[0.3em] text-muted uppercase">
          Work
        </span>
        <h1 className="mb-16 text-4xl font-bold tracking-tight md:text-5xl">
          All projects.
        </h1>

        <div className="space-y-0">
          {projects.map((p, i) => (
            <div
              key={p.title}
              className="group border-t border-white/10 py-8 transition-colors hover:border-white/20"
            >
              <div className="flex items-start justify-between gap-8">
                <div className="flex-1">
                  <div className="mb-2 flex items-center gap-3">
                    <span className="font-mono text-xs text-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h2 className="text-lg font-bold tracking-tight">{p.title}</h2>
                  </div>
                  <p className="ml-8 text-sm text-muted">{p.desc}</p>
                </div>
                <div className="hidden gap-2 md:flex">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="border border-white/10 px-2 py-1 font-mono text-[10px] tracking-wider text-muted uppercase"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
          <div className="border-t border-white/10" />
        </div>
      </div>
    </section>
  );
}
