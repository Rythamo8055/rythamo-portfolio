"use client";

import { useEffect, useRef, useState } from "react";

export default function HeroSVG() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimate(true), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="absolute inset-0 z-0 flex items-center justify-center opacity-20">
      <svg
        ref={svgRef}
        viewBox="0 0 800 800"
        className="h-full w-full max-h-[90vh]"
        fill="none"
        stroke="#ffffff"
        strokeWidth="0.5"
      >
        {/* Large bizarre curve */}
        <path
          d="M 50 400 C 150 100, 350 100, 400 400 S 650 700, 750 400"
          className={animate ? "svg-trace animate" : "svg-trace"}
          strokeWidth="0.8"
        />

        {/* Counter curve */}
        <path
          d="M 50 450 C 200 750, 350 750, 400 450 S 600 150, 750 450"
          className={animate ? "svg-trace animate" : "svg-trace"}
          strokeWidth="0.3"
          style={{ animationDelay: "0.3s" }}
        />

        {/* Tight spiral-ish */}
        <path
          d="M 400 200 C 500 200, 550 300, 500 350 S 350 400, 300 350 S 300 250, 400 200"
          className={animate ? "svg-trace animate" : "svg-trace"}
          strokeWidth="0.4"
          style={{ animationDelay: "0.6s" }}
        />

        {/* Vertical flow */}
        <path
          d="M 200 50 C 180 200, 220 300, 200 400 S 180 550, 200 750"
          className={animate ? "svg-trace-slow animate" : "svg-trace-slow"}
          strokeWidth="0.3"
          style={{ animationDelay: "0.5s" }}
        />

        {/* Horizontal sweep */}
        <path
          d="M 50 300 C 200 280, 350 320, 500 300 S 650 280, 750 300"
          className={animate ? "svg-trace animate" : "svg-trace"}
          strokeWidth="0.3"
          style={{ animationDelay: "0.8s" }}
        />

        {/* Dots at intersections */}
        <circle cx="400" cy="400" r="2" fill="#ffffff" className={animate ? "svg-trace animate" : "svg-trace"} style={{ animationDelay: "1.2s" }} />
        <circle cx="200" cy="400" r="1.5" fill="#ffffff" className={animate ? "svg-trace animate" : "svg-trace"} style={{ animationDelay: "1.4s" }} />
        <circle cx="600" cy="300" r="1.5" fill="#ffffff" className={animate ? "svg-trace animate" : "svg-trace"} style={{ animationDelay: "1.6s" }} />

        {/* Cross hairs */}
        <line x1="390" y1="400" x2="410" y2="400" className={animate ? "draw-line animate" : "draw-line"} style={{ animationDelay: "1.5s" }} />
        <line x1="400" y1="390" x2="400" y2="410" className={animate ? "draw-line animate" : "draw-line"} style={{ animationDelay: "1.5s" }} />
      </svg>
    </div>
  );
}
