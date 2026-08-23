import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Rythamo (Rythamo 8055) — full-stack developer building things for the web.",
  alternates: { canonical: "https://rythamo.vercel.app/about" },
};

export default function AboutPage() {
  return (
    <section className="px-6 py-24 md:px-10 md:py-32 lg:px-16">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
          About me
        </h1>

        <div className="mt-10 space-y-6 text-lg leading-[1.8] text-muted">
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
              <div className="text-xs text-dim">{item.l}</div>
              <div className="mt-2 text-base font-semibold">{item.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
