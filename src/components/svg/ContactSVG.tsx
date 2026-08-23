"use client";

import { useEffect, useRef, useState } from "react";

export default function ContactSVG() {
  const ref = useRef<HTMLDivElement>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setAnimate(true);
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="absolute inset-0 z-0 overflow-hidden opacity-10">
      <svg
        viewBox="0 0 1200 600"
        className="h-full w-full"
        fill="none"
        stroke="#ffffff"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Radiating lines from center */}
        {Array.from({ length: 24 }, (_, i) => {
          const angle = (i / 24) * Math.PI * 2;
          const x2 = 600 + Math.cos(angle) * 500;
          const y2 = 300 + Math.sin(angle) * 500;
          return (
            <line
              key={i}
              x1="600"
              y1="300"
              x2={x2}
              y2={y2}
              strokeWidth="0.3"
              className={animate ? "draw-line animate" : "draw-line"}
              style={{ animationDelay: `${i * 0.08}s` }}
            />
          );
        })}

        {/* Concentric rings */}
        {[80, 160, 240, 320, 400].map((r, i) => (
          <circle
            key={r}
            cx="600"
            cy="300"
            r={r}
            strokeWidth="0.3"
            strokeDasharray="4 12"
            className="scroll-path"
            style={{ animationDuration: `${3 + i}s` }}
          />
        ))}

        {/* Organic shape */}
        <path
          d="M 400 100 C 600 50, 800 150, 700 300 S 500 450, 400 300 S 300 150, 400 100"
          strokeWidth="0.5"
          className={animate ? "svg-trace animate" : "svg-trace"}
          style={{ animationDelay: "1s" }}
        />
      </svg>
    </div>
  );
}
