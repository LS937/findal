"use client";
import React from "react";

export function GradientBackground({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative isolate flex h-full w-full items-center justify-center overflow-hidden bg-[#1a1a1c] ${className ?? ""}`}
    >
      {/* Layer 1: base gradient + SVG turbulence noise, contrast/brightness boosted */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(120% 70% at 50% 0%, rgba(255,255,255,0.55) 0%, rgba(140,140,150,0.28) 35%, transparent 72%),
            url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")
          `,
          backgroundBlendMode: "overlay",
          filter: "contrast(150%) brightness(340%)",
        }}
      />

      {/* Layer 2: much lighter multiply pass — just enough to tame color noise, not darken everything */}
      <div
        className="absolute inset-0 bg-[#0a0a0a]"
        style={{ mixBlendMode: "multiply", opacity: 0.45 }}
      />

      {/* Layer 3: soft vignette, lighter than before */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ boxShadow: "inset 0 0 160px 60px rgba(0,0,0,0.6)" }}
      />

      {/* content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export default GradientBackground;
