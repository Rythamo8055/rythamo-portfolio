import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Rythamo (Rythamo 8055). Open to collaborations, projects, and conversations.",
  alternates: { canonical: "https://rythamo.vercel.app/contact" },
};

export default function ContactPage() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-xl">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
          Get in touch
        </h1>

        <p className="mt-4 max-w-md text-[15px] text-muted">
          Open to collaborations, projects, or just a conversation.
        </p>

        <a
          href="mailto:hello@rythamo.dev"
          className="mt-8 inline-block border border-white/30 px-6 py-2.5 text-sm font-medium text-foreground transition-all hover:bg-white hover:text-black"
        >
          Email me
        </a>

        <div className="mt-12">
          <div className="mb-3 text-xs text-dim">Elsewhere</div>
          <div className="space-y-0">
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
                className="group flex items-center justify-between border-t border-white/10 py-4 transition-colors hover:border-white/20"
              >
                <span className="text-sm">{s.name}</span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-dim transition-all group-hover:translate-x-1 group-hover:text-foreground">
                  <path d="M3 11L11 3M11 3H5M11 3v6" />
                </svg>
              </a>
            ))}
            <div className="border-t border-white/10" />
          </div>
        </div>
      </div>
    </section>
  );
}
