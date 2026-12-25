import type { CSSProperties, ReactNode } from "react";

/** Shared wobble that makes the vector lines look inked by hand. Rendered once in the root layout. */
export function DoodleDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
      <filter id="doodle-ink" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" />
        <feDisplacementMap in="SourceGraphic" scale="3.2" />
      </filter>
    </svg>
  );
}

type Box = [x: number, y: number, width: number, height: number];

/**
 * A drawing with still parts (children) and moving parts (movers).
 * Movers are separate elements so the browser moves them without redrawing the ink filter.
 */
export function Scene({
  size,
  movers,
  className = "",
  children,
}: {
  size: [width: number, height: number];
  movers?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  const style = { aspectRatio: `${size[0]} / ${size[1]}`, "--scene-w": size[0], "--scene-h": size[1] } as CSSProperties;
  return (
    <div className={`doodle-stage ${className}`} style={style} aria-hidden="true">
      <svg className="doodle" viewBox={`0 0 ${size[0]} ${size[1]}`}>
        <g filter="url(#doodle-ink)">{children}</g>
      </svg>
      {movers}
    </div>
  );
}

/** One moving part, drawn in the scene's own coordinates. `move` picks a .move-* animation in doodles.css. */
export function Mover({
  box: [x, y, width, height],
  move,
  seconds,
  // Crossing parts start mid-journey so something is on screen at first glance
  delay = move === "cross" ? (seconds ?? 18) * -0.4 : 0,
  children,
}: {
  box: Box;
  move: string;
  seconds?: number;
  delay?: number;
  children: ReactNode;
}) {
  const style = {
    "--x": x,
    "--y": y,
    "--w": width,
    animationDelay: `${delay}s`,
    ...(seconds ? { animationDuration: `${seconds}s` } : {}),
  } as CSSProperties;
  return (
    <svg className={`doodle doodle-mover move-${move}`} viewBox={`${x} ${y} ${width} ${height}`} style={style}>
      <g filter="url(#doodle-ink)">{children}</g>
    </svg>
  );
}

/** Path for a line of hand-drawn waves. */
export const waves = (x: number, y: number, count: number) => `M${x} ${y}q8-7 16 0${"t16 0".repeat(count - 1)}`;
