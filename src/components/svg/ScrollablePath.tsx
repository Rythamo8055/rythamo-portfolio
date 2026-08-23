"use client";

import { useEffect, useRef, useState } from "react";

export default function ScrollablePath() {
  const pathRef = useRef<SVGPathElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const elementHeight = rect.height;
      const scrolled = windowHeight - rect.top;
      const total = windowHeight + elementHeight;
      setProgress(Math.min(Math.max(scrolled / total, 0), 1));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const pathLength = 1600;
  const dashOffset = pathLength * (1 - progress);

  return (
    <div ref={containerRef} className="relative h-[400px] w-full">
      <svg
        viewBox="0 0 1200 400"
        className="h-full w-full"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Background trace (dim) */}
        <path
          d="M 0 200 C 100 50, 250 350, 400 200 S 600 50, 800 200 S 1000 350, 1200 200"
          strokeWidth="0.3"
          stroke="#333333"
        />

        {/* Animated progress path */}
        <path
          ref={pathRef}
          d="M 0 200 C 100 50, 250 350, 400 200 S 600 50, 800 200 S 1000 350, 1200 200"
          strokeWidth="1.5"
          strokeDasharray={pathLength}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
        />

        {/* Traveling dot */}
        <circle
          r="4"
          fill="#ffffff"
          style={{
            offsetPath: `path("M 0 200 C 100 50, 250 350, 400 200 S 600 50, 800 200 S 1000 350, 1200 200")`,
            offsetDistance: `${progress * 100}%`,
            transition: "offset-distance 0.1s ease-out",
          }}
        />

        {/* Percentage text */}
        <text
          x="600"
          y="380"
          textAnchor="middle"
          fill="#666666"
          fontSize="12"
          fontFamily="monospace"
        >
          {Math.round(progress * 100)}%
        </text>
      </svg>
    </div>
  );
}
