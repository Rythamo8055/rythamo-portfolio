import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Rythamo",
  description:
    "Learn about Rythamo (Rythamo 8055) — a full-stack developer, open-source contributor, and creative technologist.",
  alternates: {
    canonical: "https://rythamo.vercel.app/about",
  },
};

export default function AboutPage() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-4xl font-bold md:text-5xl">
          About <span className="gradient-text">Rythamo</span>
        </h1>

        <div className="space-y-6 text-muted leading-relaxed">
          <p>
            Hey! I&apos;m Rythamo — also known as Rythamo 8055 or just Ry. I&apos;m a
            developer who loves building things for the web.
          </p>
          <p>
            My journey in tech started with curiosity and turned into a passion
            for creating elegant, performant applications. I work across the
            full stack, from designing intuitive interfaces to building robust
            backend systems.
          </p>
          <p>
            I believe in writing clean, maintainable code and contributing to
            open-source projects that help the community. Every project is an
            opportunity to learn something new and push the boundaries of what&apos;s
            possible on the web.
          </p>
          <p>
            When I&apos;m not coding, I explore new technologies, experiment with
            creative coding, and share what I learn with others.
          </p>
        </div>
      </div>
    </section>
  );
}
