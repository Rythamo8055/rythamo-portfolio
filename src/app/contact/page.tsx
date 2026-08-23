import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Rythamo (Rythamo 8055). Open to collaborations, projects, and conversations.",
  alternates: { canonical: "https://rythamo.vercel.app/contact" },
};

export default function ContactPage() {
  return (
    <section className="px-6 py-24 md:px-10 md:py-32 lg:px-16">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
          Get in touch
        </h1>

        <p className="mt-6 max-w-lg text-lg text-muted">
          Open to collaborations, projects, or just a conversation.
        </p>

        <a
          href="mailto:hello@rythamo.dev"
          className="mt-10 inline-block border border-white/30 px-8 py-3 text-base font-medium text-foreground transition-all hover:bg-white hover:text-black"
        >
          Email me
        </a>

        <div className="mt-16">
          <div className="mb-4 text-sm text-dim">Elsewhere</div>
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
              className="group flex items-center justify-between border-t border-white/10 py-5 transition-colors hover:border-white/20"
            >
              <span className="text-base">{s.name}</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-dim transition-all group-hover:translate-x-1 group-hover:text-foreground">
                <path d="M4 12L12 4M12 4H6M12 4v6" />
              </svg>
            </a>
          ))}
          <div className="border-t border-white/10" />
        </div>
      </div>
    </section>
  );
}
