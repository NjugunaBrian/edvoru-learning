"use client";

/**
 * PixelGradientBackground
 *
 * A dark, moody, heavily PIXELATED gradient: soft glowing blobs of blue
 * drift over a near-black navy base, rendered on a tiny canvas (about
 * 64x36 px) and stretched to full size with `image-rendering: pixelated`,
 * which is what creates the large, chunky blocks.
 *
 * On top of it:
 *  - an RGB split / chromatic aberration on the edges (thin red and cyan
 *    fringes) via an inline SVG filter that offsets the colour channels,
 *  - a faint film-grain noise overlay and fine horizontal scanlines,
 *    both blended with `mix-blend-mode: overlay` at ~25% opacity.
 *
 * Usage (wrapper component):
 *
 *   <PixelGradientBackground>
 *     <h2 className="text-white">…</h2>
 *   </PixelGradientBackground>
 *
 * The background sits behind the content (absolute positioning); the
 * content sits above it with `relative z-10`.
 */

import { useEffect, useId, useRef, type ReactNode } from "react";

type PixelGradientBackgroundProps = {
  children?: ReactNode;
  /** Block count across — canvas internal width in "pixels". Lower = chunkier blocks. Default: 64. */
  width?: number;
  /** Block count down — canvas internal height in "pixels". Default: 36. */
  height?: number;
  /** RGB-split / chromatic aberration strength in screen px. Set 0 to disable. Default: 4. */
  glitch?: number;
  /**
   * Blob colours drifting through the gradient. Colours with a luminance
   * below 40 are drawn as black patches instead of glows.
   * Default: royal blue, sky blue, deep navy, near-black patch, indigo.
   */
  blobColors?: string[];
};

// ── Tweak the look here ──────────────────────────────────────────────────
const BASE_COLOR = "#060b1a"; // near-black navy base
const DEFAULT_BLOB_COLORS = ["#2563eb", "#38bdf8", "#1e3a8a", "#02040c", "#6366f1"];
const CYCLE_SECONDS = 12; // seconds for one full drift cycle — bigger = slower
// ─────────────────────────────────────────────────────────────────────────

type Blob = {
  color: string;
  /** Centre position, 0..1 of the canvas. */
  x: number;
  y: number;
  /** Radius as a fraction of the larger canvas side. */
  r: number;
  /** Drift amplitude, 0..1 — how far the blob wanders. */
  ax: number;
  ay: number;
  /** Relative drift speed (multiplied into CYCLE_SECONDS). */
  speed: number;
  /** Start offset so blobs don't move in sync. */
  phase: number;
  /** Peak opacity at the blob's centre. */
  alpha: number;
  /** true = paints a black patch, false = glows on top of the base. */
  dark: boolean;
};

// Fixed composition so the layout is stable between reloads and honest to
// the design (two big glows, a halo top-right, an indigo accent and two
// near-black patches). Extra colours cycle through these slots.
const BLOB_LAYOUT: Array<Omit<Blob, "color" | "dark">> = [
  { x: 0.2, y: 0.32, r: 0.55, ax: 0.07, ay: 0.09, speed: 1.0, phase: 0.0, alpha: 0.62 },
  { x: 0.74, y: 0.62, r: 0.52, ax: 0.08, ay: 0.06, speed: 0.8, phase: 1.6, alpha: 0.58 },
  { x: 0.52, y: 0.1, r: 0.42, ax: 0.05, ay: 0.08, speed: 1.15, phase: 3.1, alpha: 0.55 },
  { x: 0.92, y: 0.24, r: 0.36, ax: 0.04, ay: 0.06, speed: 1.3, phase: 4.4, alpha: 0.5 },
  { x: 0.06, y: 0.92, r: 0.44, ax: 0.04, ay: 0.05, speed: 0.9, phase: 5.5, alpha: 0.95 },
  { x: 0.42, y: 0.88, r: 0.3, ax: 0.05, ay: 0.04, speed: 1.05, phase: 2.3, alpha: 0.9 },
];

function hexToRgb(hex: string): [number, number, number] {
  const value = hex.replace("#", "");
  const full =
    value.length === 3
      ? value
          .split("")
          .map((c) => c + c)
          .join("")
      : value;
  const int = Number.parseInt(full.slice(0, 6), 16);
  if (Number.isNaN(int)) return [0, 0, 0];
  return [(int >> 16) & 255, (int >> 8) & 255, int & 255];
}

/** Perceived brightness 0–255; used to treat very dark colours as patches. */
function luminance([r, g, b]: [number, number, number]): number {
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function buildBlobs(colors: string[]): Blob[] {
  return colors.map((color, i) => {
    const layout = BLOB_LAYOUT[i % BLOB_LAYOUT.length];
    return { ...layout, color, dark: luminance(hexToRgb(color)) < 40 };
  });
}

/** Draws one frame at time `t` (in drift cycles, e.g. 0..1 over CYCLE_SECONDS). */
function drawFrame(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  blobs: Blob[],
  t: number,
) {
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = BASE_COLOR;
  ctx.fillRect(0, 0, w, h);

  for (const blob of blobs) {
    // Gentle sine/cosine drift.
    const cx = (blob.x + blob.ax * Math.sin(t * blob.speed + blob.phase)) * w;
    const cy = (blob.y + blob.ay * Math.cos(t * blob.speed + blob.phase)) * h;
    const radius = Math.max(1, blob.r * Math.max(w, h));
    const [r, g, b] = hexToRgb(blob.color);

    const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${blob.alpha})`);
    gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

    // Glowing blobs add light on top of the base; black patches paint over it.
    ctx.globalCompositeOperation = blob.dark ? "source-over" : "lighter";
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);
  }

  ctx.globalCompositeOperation = "source-over";
}

// Film-grain noise: an SVG feTurbulence texture inlined as a data URI.
const NOISE_URI = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E")`;

export default function PixelGradientBackground({
  children,
  width = 64, // ← block size: horizontal blocks (lower = chunkier)
  height = 36, // ← block size: vertical blocks
  glitch = 4, // ← RGB-split strength in px (0 disables the fringes)
  blobColors = DEFAULT_BLOB_COLORS, // ← blob colours (very dark ones become patches)
}: PixelGradientBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // useId may return something like ":r0:" — strip everything that is
  // unsafe inside a url(#…) reference, then prefix to guarantee non-empty.
  const rawId = useId();
  const filterId = `pxg-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // The canvas stays tiny (width x height) and is stretched with CSS +
    // image-rendering: pixelated, which creates the chunky blocks.
    canvas.width = width;
    canvas.height = height;

    const blobs = buildBlobs(blobColors);
    const radiansPerSecond = (Math.PI * 2) / CYCLE_SECONDS;
    const render = (timeMs: number) =>
      drawFrame(ctx, width, height, blobs, (timeMs / 1000) * radiansPerSecond);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let raf = 0;

    if (reducedMotion) {
      // Accessibility fallback: draw one still frame instead of animating.
      render(4200);
    } else {
      const loop = (now: number) => {
        render(now);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    return () => cancelAnimationFrame(raf);
  }, [width, height, blobColors]);

  return (
    <div className="relative isolate h-full w-full overflow-hidden bg-[#060b1a]">
      {/*
        Inline SVG filter for the RGB split: it keeps only the red channel,
        shifts it right by `glitch` px; keeps the green+blue (cyan) channels
        and shifts them left; then recombines both with `screen`, leaving
        thin red/cyan fringes along the pixel-block edges.
      */}
      <svg
        aria-hidden="true"
        focusable="false"
        className="absolute h-0 w-0 overflow-hidden"
      >
        <defs>
          <filter
            id={filterId}
            x="-10%"
            y="-10%"
            width="120%"
            height="120%"
            colorInterpolationFilters="sRGB"
          >
            <feColorMatrix
              in="SourceGraphic"
              type="matrix"
              values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
              result="red"
            />
            <feOffset in="red" dx={glitch} dy="0" result="redShifted" />
            <feColorMatrix
              in="SourceGraphic"
              type="matrix"
              values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"
              result="cyan"
            />
            <feOffset in="cyan" dx={-glitch} dy="0" result="cyanShifted" />
            <feBlend in="redShifted" in2="cyanShifted" mode="screen" />
          </filter>
        </defs>
      </svg>

      {/* The pixelated gradient itself */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
        style={{
          imageRendering: "pixelated",
          filter: `url(#${filterId})`,
        }}
      />

      {/* Faint film-grain noise */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mix-blend-overlay"
        style={{ backgroundImage: NOISE_URI, opacity: 0.25 }}
      />

      {/* Fine horizontal scanlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mix-blend-overlay"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, rgba(0, 0, 0, 0.55) 0px, rgba(0, 0, 0, 0.55) 1px, transparent 1px, transparent 3px)",
          opacity: 0.25,
        }}
      />

      {/* Scrim: keeps the pixel texture visible while guaranteeing
          high-contrast text for the content placed on top. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#060b1a]/30"
      />

      {/* Content sits above the background and overlays */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
