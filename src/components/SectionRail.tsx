"use client";

import { useEffect } from "react";

const sections = [
  { id: "about", label: "About me" },
  { id: "work", label: "Selected work" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Get in touch" },
];

export default function SectionRail() {
  useEffect(() => {
    const dots = Array.from(
      document.querySelectorAll<HTMLAnchorElement>("[data-rail]")
    );
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => !!el);
    if (!els.length) return;

    /* Kage rail: the section owning most of the viewport lights its dot */
    const ratios = new Map<HTMLElement, number>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) =>
          ratios.set(e.target as HTMLElement, e.isIntersecting ? e.intersectionRatio : 0)
        );
        let best = 0;
        let bestEl: HTMLElement | null = null;
        els.forEach((el) => {
          const r = ratios.get(el) ?? 0;
          if (r > best) { best = r; bestEl = el; }
        });
        dots.forEach((d) =>
          d.classList.toggle("on", bestEl?.id === d.dataset.rail)
        );
      },
      { threshold: [0, 0.15, 0.3, 0.5] }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav
      aria-label="Sections"
      className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex"
    >
      {sections.map((s) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          aria-label={s.label}
          title={s.label}
          data-rail={s.id}
          data-cursor
          className="group grid h-[12px] w-[22px] place-items-center"
        >
          <i className="rail-dot group-hover:bg-white/60" />
        </a>
      ))}
    </nav>
  );
}
