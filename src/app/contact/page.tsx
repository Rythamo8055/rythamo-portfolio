import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Rythamo",
  description:
    "Get in touch with Rythamo (Rythamo 8055). Open to collaborations, projects, and conversations.",
  alternates: { canonical: "https://rythamo.vercel.app/contact" },
};

export default function ContactPage() {
  return (
    <section className="px-6 py-32">
      <div className="mx-auto max-w-2xl text-center">
        <span className="mb-4 block font-mono text-xs tracking-[0.3em] text-muted uppercase">
          Contact
        </span>
        <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
          Say hello.
        </h1>
        <p className="mb-10 text-sm text-muted">
          Open to collaborations, projects, or just a conversation.
        </p>

        <a
          href="mailto:hello@rythamo.dev"
          className="inline-block border border-white px-8 py-3 text-xs font-medium tracking-widest uppercase text-white transition-all hover:bg-white hover:text-black"
        >
          Email Me
        </a>

        <div className="mt-12 flex justify-center gap-12">
          {[
            { name: "GitHub", url: "https://github.com/rythamo" },
            { name: "LinkedIn", url: "https://linkedin.com" },
            { name: "Twitter", url: "https://twitter.com" },
          ].map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs tracking-wider text-muted transition-colors hover:text-white"
            >
              {s.name}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
