import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Rythamo",
  description:
    "Learn about Rythamo (Rythamo 8055) — a full-stack developer, open-source contributor, and creative technologist.",
  alternates: { canonical: "https://rythamo.vercel.app/about" },
};

export default function AboutPage() {
  return (
    <section className="px-6 py-32">
      <div className="mx-auto max-w-3xl">
        <span className="mb-4 block font-mono text-xs tracking-[0.3em] text-muted uppercase">
          About
        </span>
        <h1 className="mb-8 text-4xl font-bold tracking-tight md:text-6xl">
          Rythamo
        </h1>

        <div className="space-y-6 text-sm leading-relaxed text-muted">
          <p>
            Also known as <span className="text-foreground">Rythamo 8055</span>{" "}
            or simply <span className="text-foreground">Ry</span>. Developer who
            loves building things for the web.
          </p>
          <p>
            Started with curiosity. Turned into obsession. I work across the full
            stack — from pixel-perfect interfaces to scalable backends.
          </p>
          <p>
            Clean code. Sharp design. Things that just work. When not shipping
            code, exploring new tech and contributing to open source.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-px bg-white/10">
          {[
            { l: "Location", v: "Earth" },
            { l: "Focus", v: "Full-Stack" },
            { l: "Stack", v: "React / Node" },
            { l: "Status", v: "Open to work" },
          ].map((item) => (
            <div key={item.l} className="bg-black p-6">
              <div className="font-mono text-[10px] tracking-wider text-muted uppercase">
                {item.l}
              </div>
              <div className="mt-2 text-sm font-bold">{item.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
