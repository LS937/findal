"use client";

import { useEffect, useRef, useState } from "react";

type HandwrittenTextProps = {
  text: string;
  className?: string;
  fontClassName?: string;
  fontSize?: number;
  color?: string;
  strokeWidth?: number;
  duration?: number;
};

export function HandwrittenText({
  text,
  className,
  fontClassName,
  fontSize = 56,
  color = "currentColor",
  strokeWidth = 1,
  duration = 2.2,
}: HandwrittenTextProps) {
  const textRef = useRef<SVGTextElement>(null);
  const [length, setLength] = useState<number | null>(null);
  const [viewBox, setViewBox] = useState("0 0 1 1");
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const measure = () => {
      const el = textRef.current;
      if (!el || cancelled) return;
      const textLength = el.getComputedTextLength();
      const bbox = el.getBBox();
      const padding = fontSize * 0.2;
      setViewBox(
        `${bbox.x - padding} ${bbox.y - padding} ${bbox.width + padding * 2} ${bbox.height + padding * 2}`,
      );
      setLength(textLength);
    };

    const ready = document.fonts?.ready ?? Promise.resolve();
    ready.then(() => requestAnimationFrame(measure));

    return () => {
      cancelled = true;
    };
  }, [text, fontSize, fontClassName]);

  useEffect(() => {
    if (length === null) return;
    const id = requestAnimationFrame(() => setDrawn(true));
    return () => cancelAnimationFrame(id);
  }, [length]);

  return (
    <svg
      className={className}
      viewBox={viewBox}
      width="100%"
      height="100%"
      style={{ overflow: "visible" }}
    >
      <text
        ref={textRef}
        x={0}
        y={0}
        fontSize={fontSize}
        className={fontClassName}
        fill={color}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          opacity: length === null ? 0 : 1,
          strokeDasharray: length ?? 0,
          strokeDashoffset: drawn ? 0 : (length ?? 0),
          fillOpacity: drawn ? 1 : 0,
          transition: drawn
            ? `stroke-dashoffset ${duration}s ease-in-out, fill-opacity ${duration * 0.6}s ease-in ${duration * 0.5}s`
            : "none",
        }}
      >
        {text}
      </text>
    </svg>
  );
}

export default HandwrittenText;
