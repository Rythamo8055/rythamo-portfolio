import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Rythamo",
  description:
    "Get in touch with Rythamo (Rythamo 8055). Open to collaborations, projects, and conversations.",
  alternates: {
    canonical: "https://rythamo.vercel.app/contact",
  },
};

export default function ContactPage() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="mb-6 text-4xl font-bold md:text-5xl">
          Let&apos;s <span className="gradient-text">Connect</span>
        </h1>
        <p className="mb-10 text-muted leading-relaxed">
          I&apos;m always open to new opportunities, collaborations, and interesting
          conversations. Whether you have a project idea, want to work together,
          or just want to say hi — feel free to reach out.
        </p>

        <div className="flex flex-col items-center gap-6">
          <a
            href="mailto:hello@rythamo.dev"
            className="inline-block rounded-xl bg-accent px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-accent-light hover:shadow-lg hover:shadow-accent/20"
          >
            Email Me
          </a>

          <div className="flex gap-6">
            <a
              href="https://github.com/rythamo"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              LinkedIn
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              Twitter
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
