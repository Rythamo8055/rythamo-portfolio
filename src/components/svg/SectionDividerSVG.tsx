"use client";

import { useEffect, useRef, useState } from "react";

export default function SectionDividerSVG() {
  const ref = useRef<HTMLDivElement>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setAnimate(true);
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="py-16">
      <svg
        viewBox="0 0 1200 80"
        className="mx-auto w-full max-w-5xl"
        fill="none"
        stroke="#ffffff"
        strokeWidth="0.5"
        preserveAspectRatio="none"
      >
        {/* Bizarre flowing curve */}
        <path
          d="M 0 40 C 100 20, 200 60, 300 40 S 500 20, 600 40 S 800 60, 900 40 S 1100 20, 1200 40"
          className={animate ? "svg-trace animate" : "svg-trace"}
          strokeWidth="0.6"
        />
        {/* Ghost echo */}
        <path
          d="M 0 45 C 150 65, 250 25, 400 45 S 600 65, 800 45 S 1000 25, 1200 45"
          className={animate ? "svg-trace animate" : "svg-trace"}
          strokeWidth="0.2"
          style={{ animationDelay: "0.4s" }}
        />
        {/* Center dot */}
        <circle
          cx="600"
          cy="40"
          r={animate ? 2 : 0}
          fill="#ffffff"
          style={{ transition: "r 1s ease 1.5s" }}
        />
      </svg>
    </div>
  );
}
