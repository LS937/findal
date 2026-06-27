import { type CSSProperties, type ReactNode } from "react";

type GradientBackgroundProps = {
  children?: ReactNode;
  className?: string;
};

const baseGradient: CSSProperties = {
  background:
    "linear-gradient(132deg, rgba(7, 20, 56, 0.98) 0%, rgba(15, 60, 99, 0.92) 34%, rgba(117, 211, 232, 0.82) 68%, rgba(132, 229, 170, 0.88) 100%)",
  filter: "saturate(0.86)",
};

const softLight: CSSProperties = {
  background:
    "radial-gradient(circle at 18% 18%, rgba(151, 244, 199, 0.5), transparent 30%), radial-gradient(circle at 76% 24%, rgba(184, 238, 255, 0.55), transparent 36%), radial-gradient(circle at 44% 86%, rgba(255, 255, 255, 0.28), transparent 38%)",
};

const noise: CSSProperties = {
  backgroundImage:
    "radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.34) 1px, transparent 0)",
  backgroundSize: "3px 3px",
};

export default function GradientBackground({
  children,
  className = "",
}: GradientBackgroundProps) {
  return (
    <div
      className={`relative isolate min-h-[28rem] overflow-hidden rounded-lg border border-white/45 shadow-[0_24px_70px_-36px_rgba(4,18,48,0.65)] ${className}`}
      style={baseGradient}
    >
      <div className="absolute inset-0" style={softLight} />
      <div className="absolute inset-0 bg-white/10 backdrop-blur-[0.7px]" />
      <div
        className="absolute inset-0 opacity-[0.12] mix-blend-soft-light"
        style={noise}
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.08),rgba(255,255,255,0.22)_50%,rgba(255,255,255,0.08))]" />

      {children ? <div className="relative z-10">{children}</div> : null}
    </div>
  );
}
