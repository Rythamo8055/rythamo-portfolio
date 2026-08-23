import Link from "next/link";

const projects = [
  {
    title: "Project One",
    description: "A modern web application built with Next.js and TypeScript.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    href: "#",
  },
  {
    title: "Project Two",
    description: "Open-source tooling for developers.",
    tags: ["Node.js", "React", "API"],
    href: "#",
  },
  {
    title: "Project Three",
    description: "Creative experiment pushing the boundaries of web tech.",
    tags: ["Three.js", "WebGL", "GLSL"],
    href: "#",
  },
];

export default function Projects() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-4 text-3xl font-bold md:text-4xl">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <p className="mb-12 max-w-2xl text-muted">
          A selection of projects I&apos;ve built and contributed to.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.title}
              href={project.href}
              className="card-hover group rounded-2xl border border-border bg-card p-6"
            >
              <h3 className="mb-2 text-lg font-semibold transition-colors group-hover:text-accent-light">
                {project.title}
              </h3>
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

        <div className="mt-10 text-center">
          <Link
            href="/projects"
            className="text-sm font-medium text-accent-light transition-colors hover:text-accent"
          >
            View all projects &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
