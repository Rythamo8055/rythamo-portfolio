import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Rythamo",
  description:
    "Get in touch with Rythamo (Rythamo 8055). Open to collaborations, projects, and conversations about web development.",
  alternates: {
    canonical: "https://rythamo.vercel.app/contact",
  },
};

export default function ContactPage() {
  return (
    <section className="px-6 py-32">
      <div className="mx-auto max-w-2xl text-center">
        <span className="mb-4 block text-sm font-medium tracking-widest text-accent-light uppercase">
          Contact
        </span>
        <h1 className="mb-6 text-4xl font-bold md:text-5xl">
          Let&apos;s <span className="gradient-text">Connect</span>
        </h1>
        <p className="mb-10 text-lg text-muted leading-relaxed">
          I&apos;m always open to new opportunities, collaborations, and interesting
          conversations. Whether you have a project idea, want to work together,
          or just want to say hi — feel free to reach out.
        </p>

        <div className="flex flex-col items-center gap-8">
          <a
            href="mailto:hello@rythamo.dev"
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-accent-light hover:shadow-lg hover:shadow-accent/20"
          >
            <span>Say Hello</span>
            <span>&rarr;</span>
          </a>

          <div className="grid grid-cols-3 gap-4">
            {[
              { name: "GitHub", url: "https://github.com/rythamo", icon: "GH" },
              { name: "LinkedIn", url: "https://linkedin.com", icon: "LI" },
              { name: "Twitter", url: "https://twitter.com", icon: "TW" },
            ].map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-2 rounded-xl border border-border bg-card p-4 transition-all hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-xs font-bold text-accent-light">
                  {social.icon}
                </div>
                <span className="text-xs text-muted group-hover:text-foreground">
                  {social.name}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
