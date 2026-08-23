export default function Skills() {
  const skillGroups = [
    {
      category: "Frontend",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML/CSS"],
    },
    {
      category: "Backend",
      skills: ["Node.js", "Express", "Python", "REST APIs", "GraphQL"],
    },
    {
      category: "Tools",
      skills: ["Git", "Docker", "Linux", "CI/CD", "Vercel"],
    },
  ];

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-4 text-3xl font-bold md:text-4xl">
          <span className="gradient-text">Skills</span> &amp; Tech
        </h2>
        <p className="mb-12 max-w-2xl text-muted">
          Technologies I work with daily.
        </p>

        <div className="grid gap-8 sm:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.category}>
              <h3 className="mb-4 text-sm font-semibold tracking-widest text-accent-light uppercase">
                {group.category}
              </h3>
              <ul className="space-y-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="text-muted">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
