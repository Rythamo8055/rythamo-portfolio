"use client";

import { useEffect, useRef, useState } from "react";

export default function AbstractOrb() {
  const ref = useRef<HTMLDivElement>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimate(true), 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <div ref={ref} className="relative h-[300px] w-[300px] md:h-[400px] md:w-[400px]">
      <svg
        viewBox="0 0 400 400"
        className="h-full w-full animate-spin-slow"
        fill="none"
        stroke="#ffffff"
        strokeWidth="0.5"
      >
        {/* Outer ring */}
        <circle
          cx="200"
          cy="200"
          r="180"
          strokeDasharray="8 12"
          className="scroll-path"
        />

        {/* Inner rings */}
        <circle
          cx="200"
          cy="200"
          r="140"
          strokeDasharray="4 20"
          className="scroll-path"
          style={{ animationDirection: "reverse", animationDuration: "3s" }}
        />
        <circle
          cx="200"
          cy="200"
          r="100"
          strokeDasharray="2 8"
          className="scroll-path"
          style={{ animationDuration: "4s" }}
        />

        {/* Bizarre inner curves */}
        <path
          d="M 200 60 C 300 100, 340 200, 200 340 S 100 300, 200 200 S 200 100, 200 60"
          className={animate ? "svg-trace animate" : "svg-trace"}
          strokeWidth="0.6"
        />
        <path
          d="M 120 120 C 200 80, 280 120, 320 200 S 280 320, 200 280 S 80 200, 120 120"
          className={animate ? "svg-trace animate" : "svg-trace"}
          strokeWidth="0.4"
          style={{ animationDelay: "0.5s" }}
        />

        {/* Cross lines */}
        <line x1="200" y1="20" x2="200" y2="380" strokeWidth="0.2" strokeDasharray="2 6" className="scroll-path" />
        <line x1="20" y1="200" x2="380" y2="200" strokeWidth="0.2" strokeDasharray="2 6" className="scroll-path" />
        <line x1="70" y1="70" x2="330" y2="330" strokeWidth="0.2" strokeDasharray="2 6" className="scroll-path" />
        <line x1="330" y1="70" x2="70" y2="330" strokeWidth="0.2" strokeDasharray="2 6" className="scroll-path" />

        {/* Center */}
        <circle cx="200" cy="200" r="3" fill="#ffffff" />
        <circle cx="200" cy="200" r="8" strokeDasharray="2 4" className="scroll-path" />
      </svg>

      {/* Pulse ring */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-4 w-4 rounded-full border border-white/20 animate-pulse-ring" />
      </div>
    </div>
  );
}
