import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Rythamo",
  description:
    "Learn about Rythamo (Rythamo 8055) — a full-stack developer, open-source contributor, and creative technologist building for the web.",
  alternates: {
    canonical: "https://rythamo.vercel.app/about",
  },
};

export default function AboutPage() {
  return (
    <section className="px-6 py-32">
      <div className="mx-auto max-w-3xl">
        <span className="mb-4 block text-sm font-medium tracking-widest text-accent-light uppercase">
          About
        </span>
        <h1 className="mb-8 text-4xl font-bold md:text-5xl">
          About <span className="gradient-text">Rythamo</span>
        </h1>

        <div className="space-y-6 text-lg text-muted leading-relaxed">
          <p>
            Hey! I&apos;m <span className="font-semibold text-foreground">Rythamo</span> —
            also known as <span className="font-semibold text-foreground">Rythamo 8055</span> or
            simply <span className="font-semibold text-foreground">Ry</span>. I&apos;m a developer
            who loves building things for the web.
          </p>
          <p>
            My journey in tech started with curiosity and turned into a passion
            for creating elegant, performant applications. I work across the
            full stack — from designing intuitive interfaces to architecting
            scalable backends.
          </p>
          <p>
            I believe in writing clean, maintainable code and contributing to
            open-source projects that help the community. Every project is an
            opportunity to learn something new and push the boundaries of
            what&apos;s possible on the web.
          </p>
          <p>
            When I&apos;m not coding, you&apos;ll find me exploring new technologies,
            experimenting with creative coding and Three.js, and sharing what
            I learn with others.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-6">
          {[
            { label: "Location", value: "Earth" },
            { label: "Focus", value: "Full-Stack Web" },
            { label: "Languages", value: "EN, Code" },
            { label: "Status", value: "Open to work" },
          ].map((item) => (
            <div key={item.label} className="rounded-xl border border-border bg-card p-4">
              <div className="text-xs text-muted">{item.label}</div>
              <div className="mt-1 text-sm font-semibold">{item.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
