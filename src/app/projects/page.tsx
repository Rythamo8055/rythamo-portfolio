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
      "This very site — a modern, SEO-optimized portfolio built with Next.js and Tailwind CSS.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    href: "#",
  },
  {
    title: "Open Source CLI Tool",
    description:
      "A developer tool that simplifies workflow automation and boosts productivity.",
    tags: ["Node.js", "CLI", "npm"],
    href: "#",
  },
  {
    title: "Real-time Chat App",
    description:
      "A WebSocket-powered chat application with real-time messaging and presence indicators.",
    tags: ["React", "Socket.io", "Express"],
    href: "#",
  },
  {
    title: "E-commerce Platform",
    description:
      "Full-featured online store with cart, checkout, and payment integration.",
    tags: ["Next.js", "Stripe", "PostgreSQL"],
    href: "#",
  },
  {
    title: "AI Content Generator",
    description:
      "Leverages AI APIs to generate and optimize content for blogs and social media.",
    tags: ["Python", "FastAPI", "OpenAI"],
    href: "#",
  },
  {
    title: "Dashboard Analytics",
    description:
      "Interactive analytics dashboard with charts, filters, and real-time data visualization.",
    tags: ["React", "D3.js", "TypeScript"],
    href: "#",
  },
];

export default function ProjectsPage() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-4 text-4xl font-bold md:text-5xl">
          <span className="gradient-text">Projects</span>
        </h1>
        <p className="mb-12 text-muted">
          A collection of work by Rythamo.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.title}
              href={project.href}
              className="card-hover group rounded-2xl border border-border bg-card p-6"
            >
              <h2 className="mb-2 text-lg font-semibold transition-colors group-hover:text-accent-light">
                {project.title}
              </h2>
              <p className="mb-4 text-sm text-muted">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent-light"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
