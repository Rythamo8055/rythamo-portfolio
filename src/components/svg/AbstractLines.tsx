"use client";

import { useEffect, useRef, useState } from "react";

export default function AbstractLines() {
  const ref = useRef<HTMLDivElement>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setAnimate(true);
      },
      { threshold: 0.2 }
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
        strokeWidth="0.5"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Horizontal scanning lines */}
        {Array.from({ length: 8 }, (_, i) => (
          <line
            key={`h-${i}`}
            x1="0"
            y1={80 + i * 70}
            x2="1200"
            y2={80 + i * 70}
            className={animate ? "draw-line animate" : "draw-line"}
            style={{ animationDelay: `${i * 0.15}s` }}
            strokeDasharray="4 8"
          />
        ))}

        {/* Vertical scanning lines */}
        {Array.from({ length: 12 }, (_, i) => (
          <line
            key={`v-${i}`}
            x1={100 + i * 100}
            y1="0"
            x2={100 + i * 100}
            y2="600"
            className={animate ? "draw-line animate" : "draw-line"}
            style={{ animationDelay: `${i * 0.1 + 0.5}s` }}
            strokeDasharray="2 16"
          />
        ))}

        {/* Abstract organic shape */}
        <path
          d="M 0 300 Q 200 100 400 300 T 800 300 T 1200 300"
          className={animate ? "svg-trace animate" : "svg-trace"}
          strokeWidth="0.8"
          style={{ animationDelay: "0.3s" }}
        />
        <path
          d="M 0 350 Q 300 550 600 350 T 1200 350"
          className={animate ? "svg-trace animate" : "svg-trace"}
          strokeWidth="0.3"
          style={{ animationDelay: "0.6s" }}
        />
      </svg>
    </div>
  );
}
