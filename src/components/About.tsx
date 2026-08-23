export default function About() {
  const highlights = [
    {
      label: "Full-Stack",
      description: "React, Next.js, Node.js, TypeScript & more",
    },
    {
      label: "Open Source",
      description: "Contributing to projects that matter",
    },
    {
      label: "Creative",
      description: "Blending design with technology",
    },
  ];

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-4 text-3xl font-bold md:text-4xl">
          About <span className="gradient-text">Rythamo</span>
        </h2>
        <p className="mb-12 max-w-2xl text-muted leading-relaxed">
          I&apos;m a developer who loves turning ideas into reality. Whether it&apos;s
          crafting pixel-perfect interfaces or architecting scalable backends, I
          care about every detail. When I&apos;m not coding, you&apos;ll find me exploring
          new technologies and contributing to the open-source community.
        </p>

        <div className="grid gap-6 sm:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="card-hover rounded-2xl border border-border bg-card p-6"
            >
              <h3 className="mb-2 text-lg font-semibold">{item.label}</h3>
              <p className="text-sm text-muted">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
