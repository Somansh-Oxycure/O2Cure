"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";

import type { MaxCureVariant } from "@/components/maxcure/MaxCureHero";

export type SeasonalParticleKind = "sakura" | "leaf";

export interface SeasonalParticleSpec {
  kind: SeasonalParticleKind;
  startLeft: string;
  startTop: string;
  xFrames: [string, string, string, string];
  yFrames: [string, string, string, string];
  xTimes: [number, number, number, number];
  yTimes: [number, number, number, number];
  size: number;
  startRotate: number;
  rotFrames: [number, number, number, number];
  scaleXFrames: [number, number, number, number];
  delay: number;
  duration: number;
  opacity: number;
  blurPx: number;
  paletteIndex: number;
  shapeVariant: 0 | 1;
}

export interface SeasonalWave {
  key: number;
  variant: MaxCureVariant;
  particles: SeasonalParticleSpec[];
}

const SAKURA_PALETTES: readonly [
  { from: string; mid: string; to: string },
  { from: string; mid: string; to: string },
  { from: string; mid: string; to: string },
] = [
  { from: "#fbe4ec", mid: "#f0acc2", to: "#da7e9d" },
  { from: "#fff1f5", mid: "#f5c2d3", to: "#e391ad" },
  { from: "#f6d1de", mid: "#e592ae", to: "#cc6c8c" },
];

// Bright sunlit foliage greens matched to the Fresh canopy tree asset
const LEAF_PALETTES: readonly [
  { from: string; mid: string; to: string },
  { from: string; mid: string; to: string },
  { from: string; mid: string; to: string },
  { from: string; mid: string; to: string },
] = [
  { from: "#b8dc52", mid: "#7ea82b", to: "#4c6b17" }, // bright sunlit canopy green
  { from: "#a4cc3f", mid: "#6c9122", to: "#425d14" }, // lush mid-canopy green
  { from: "#c8e668", mid: "#8fb935", to: "#58781c" }, // fresh sunlit leaf tip
  { from: "#95be35", mid: "#5d7d1e", to: "#3c5411" }, // rich vibrant foliage green
];

function randRange(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function shuffledIndices(count: number): number[] {
  const arr = Array.from({ length: count }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function randomTimes(
  mid1Min: number,
  mid1Max: number,
  mid2Min: number,
  mid2Max: number,
): [number, number, number, number] {
  return [
    0,
    Number(randRange(mid1Min, mid1Max).toFixed(2)),
    Number(randRange(mid2Min, mid2Max).toFixed(2)),
    1,
  ];
}

function randomDelay(idx: number, count: number): number {
  const earlyThreshold = Math.ceil(count * 0.25);
  const raw = idx < earlyThreshold ? randRange(0, 1.0) : randRange(0.8, 5.2);
  return Number(raw.toFixed(2));
}

function randomStartTop(): string {
  return `-${Math.round(randRange(3, 18))}%`;
}

function randomOrganicXFrames(
  meanderMin: number,
  meanderMax: number,
): [string, string, string, string] {
  const netDrift = randRange(-28, 38);
  const dir1 = Math.random() < 0.5 ? 1 : -1;
  const dir2 = Math.random() < 0.5 ? 1 : -1;
  const dir3 = Math.random() < 0.5 ? 1 : -1;
  const x1 = Math.round(
    netDrift * 0.32 + randRange(meanderMin, meanderMax) * dir1,
  );
  const x2 = Math.round(
    netDrift * 0.68 + randRange(meanderMin, meanderMax) * dir2,
  );
  const x3 = Math.round(
    netDrift + randRange(meanderMin * 0.7, meanderMax * 0.9) * dir3,
  );
  return ["0px", `${x1}px`, `${x2}px`, `${x3}px`];
}

function randomFlutterFrames(
  minScale: number,
  maxMidScale: number,
): [number, number, number, number] {
  const inverted = Math.random() < 0.5;
  const a = Number(randRange(minScale, maxMidScale).toFixed(2));
  const b = Number(randRange(0.82, 1.0).toFixed(2));
  const c = Number(randRange(minScale + 0.05, maxMidScale + 0.03).toFixed(2));
  return inverted ? [b, a, c, 1] : [1, a, b, c];
}

function generateSakuraWave(): SeasonalParticleSpec[] {
  const count = 32;
  const slotWidth = 92 / count;
  const slots = shuffledIndices(count);

  return Array.from({ length: count }, (_, idx) => {
    const slot = slots[idx];
    const startLeft = `${(3 + slot * slotWidth + randRange(0.2, Math.max(0.4, slotWidth - 0.2))).toFixed(1)}%`;

    const blurRoll = Math.random();
    const blurPx = blurRoll < 0.16 ? 1.2 : blurRoll < 0.48 ? 0.6 : 0;

    const size =
      blurPx === 1.2
        ? Math.round(randRange(15, 19))
        : blurPx === 0.6
          ? Math.round(randRange(10, 14))
          : Math.round(randRange(12, 16));

    const opacity =
      blurPx === 1.2
        ? Number(randRange(0.36, 0.48).toFixed(2))
        : blurPx === 0.6
          ? Number(randRange(0.4, 0.54).toFixed(2))
          : Number(randRange(0.48, 0.66).toFixed(2));

    const startRotate = Math.round(randRange(-55, 55));
    const rotDirection = Math.random() < 0.5 ? 1 : -1;
    const totalRot = Math.round(randRange(50, 160)) * rotDirection;

    return {
      kind: "sakura",
      startLeft,
      startTop: randomStartTop(),
      xFrames: randomOrganicXFrames(18, 66),
      yFrames: ["0vh", "36vh", "74vh", "114vh"],
      xTimes: randomTimes(0.22, 0.44, 0.56, 0.8),
      yTimes: randomTimes(0.28, 0.4, 0.62, 0.76),
      size,
      startRotate,
      rotFrames: [
        startRotate,
        startRotate + Math.round(totalRot * randRange(0.26, 0.44)),
        startRotate + Math.round(totalRot * randRange(0.58, 0.78)),
        startRotate + totalRot,
      ],
      scaleXFrames: randomFlutterFrames(0.55, 0.85),
      delay: randomDelay(idx, count),
      duration: Number(randRange(6.5, 13.5).toFixed(2)),
      opacity,
      blurPx,
      paletteIndex: Math.floor(Math.random() * SAKURA_PALETTES.length),
      shapeVariant: (Math.random() < 0.5 ? 0 : 1) as 0 | 1,
    };
  });
}

function generateFreshLeafWave(): SeasonalParticleSpec[] {
  const count = 28;
  const slotWidth = 92 / count;
  const slots = shuffledIndices(count);

  return Array.from({ length: count }, (_, idx) => {
    const slot = slots[idx];
    const startLeft = `${(3 + slot * slotWidth + randRange(0.2, Math.max(0.4, slotWidth - 0.2))).toFixed(1)}%`;

    const blurRoll = Math.random();
    const blurPx = blurRoll < 0.16 ? 1.2 : blurRoll < 0.48 ? 0.6 : 0;

    const size =
      blurPx === 1.2
        ? Math.round(randRange(18, 22))
        : blurPx === 0.6
          ? Math.round(randRange(13, 17))
          : Math.round(randRange(15, 20));

    const opacity =
      blurPx > 0
        ? Number(randRange(0.38, 0.52).toFixed(2))
        : Number(randRange(0.42, 0.64).toFixed(2));

    const startRotate = Math.round(randRange(-60, 60));
    const rotDirection = Math.random() < 0.5 ? 1 : -1;
    const totalRot = Math.round(randRange(65, 175)) * rotDirection;

    return {
      kind: "leaf",
      startLeft,
      startTop: randomStartTop(),
      xFrames: randomOrganicXFrames(22, 74),
      yFrames: ["0vh", "36vh", "74vh", "114vh"],
      xTimes: randomTimes(0.22, 0.44, 0.56, 0.8),
      yTimes: randomTimes(0.28, 0.4, 0.62, 0.76),
      size,
      startRotate,
      rotFrames: [
        startRotate,
        startRotate + Math.round(totalRot * randRange(0.25, 0.42)),
        startRotate + Math.round(totalRot * randRange(0.58, 0.78)),
        startRotate + totalRot,
      ],
      scaleXFrames: randomFlutterFrames(0.55, 0.85),
      delay: randomDelay(idx, count),
      duration: Number(randRange(7.0, 14.2).toFixed(2)),
      opacity,
      blurPx,
      paletteIndex: Math.floor(Math.random() * LEAF_PALETTES.length),
      shapeVariant: (Math.random() < 0.5 ? 0 : 1) as 0 | 1,
    };
  });
}

export function generateSeasonalWave(
  variant: MaxCureVariant,
): SeasonalParticleSpec[] {
  if (variant === "Fresh") return generateFreshLeafWave();
  if (variant === "365") return [];
  return generateSakuraWave();
}

function CherryBlossomPetal({
  gradId,
  paletteIndex,
  shapeVariant,
}: {
  gradId: string;
  paletteIndex: number;
  shapeVariant: 0 | 1;
}) {
  const palette = SAKURA_PALETTES[paletteIndex % SAKURA_PALETTES.length];

  return (
    <svg viewBox="0 0 24 24" fill="none" className="size-full">
      <defs>
        <linearGradient id={gradId} x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor={palette.from} />
          <stop offset="52%" stopColor={palette.mid} />
          <stop offset="100%" stopColor={palette.to} />
        </linearGradient>
      </defs>
      {shapeVariant === 0 ? (
        <>
          <path
            d="M12.2 2.8C9.3 5.4 6.8 9.6 7.4 14.3C7.9 18 10.2 20.6 12 21.2C13.9 20.4 16.2 17.6 16.7 13.9C17.3 9.4 15.1 5.5 12.2 2.8ZM12.1 6.1L11.1 3.9C11.7 3.6 12.5 3.6 13.2 4L12.1 6.1Z"
            fill={`url(#${gradId})`}
          />
          <path
            d="M12.1 8.4C11 11.4 10.9 14.8 11.9 18.6"
            stroke="#fff7fa"
            strokeOpacity="0.45"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <path
            d="M13.6 3.2C9.4 4.8 5.8 8.9 5.9 13.9C6 17.8 8.9 20.7 11.6 21.1C14.7 20.5 17.9 17.2 18.4 12.8C18.9 8.7 16.6 5.1 13.6 3.2ZM13 6.5L12.5 4.1C13.3 3.9 14.1 4.1 14.7 4.5L13 6.5Z"
            fill={`url(#${gradId})`}
          />
          <path
            d="M12.8 8.6C11.4 11.7 11.1 15 11.7 18.5"
            stroke="#fff7fa"
            strokeOpacity="0.45"
            strokeWidth="0.95"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}

function FreshGreenLeaf({
  gradId,
  paletteIndex,
  shapeVariant,
}: {
  gradId: string;
  paletteIndex: number;
  shapeVariant: 0 | 1;
}) {
  const palette = LEAF_PALETTES[paletteIndex % LEAF_PALETTES.length];

  return (
    <svg viewBox="0 0 24 24" fill="none" className="size-full">
      <defs>
        <linearGradient id={gradId} x1="18%" y1="8%" x2="84%" y2="92%">
          <stop offset="0%" stopColor={palette.from} />
          <stop offset="52%" stopColor={palette.mid} />
          <stop offset="100%" stopColor={palette.to} />
        </linearGradient>
      </defs>
      {shapeVariant === 0 ? (
        <>
          {/* Slender sunlit foliage leaf */}
          <path
            d="M13.2 2.4C8.4 5.2 5.4 10.6 6.2 16.1C6.5 18.1 7.6 19.6 8.8 20.5L7.4 22.1"
            stroke={palette.to}
            strokeOpacity="0.6"
            strokeWidth="0.85"
            strokeLinecap="round"
          />
          <path
            d="M13.6 2.2C10.1 4.8 7 9.4 7.4 14.4C7.7 17.6 9.5 19.7 11.6 20.6C14.8 18.8 17.8 14.4 17.5 9.1C17.2 5.9 15.6 3.5 13.6 2.2Z"
            fill={`url(#${gradId})`}
          />
          <path
            d="M13.1 5.4C11.9 9.5 11.4 14 11.7 19.2M12.1 10.4L14.8 8.7M11.8 13.7L9.5 12.1M11.7 16.2L14.4 14.5"
            stroke="#f3fce2"
            strokeOpacity="0.45"
            strokeWidth="0.8"
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          {/* Soft organic 3-lobed fresh green leaf */}
          <path
            d="M12 2.4C10.4 4.8 9.6 6.9 9.8 8.9C7.6 7.4 5.2 7.5 3.6 8.8C4.8 11.2 6.8 13.1 9.2 14.2C8.3 15.4 8.2 16.8 9.2 17.9C10.2 17.5 11.1 16.8 11.8 16L11.7 21.3C12 21.4 12.3 21.4 12.6 21.3L12.5 16C13.2 16.8 14.1 17.5 15.1 17.9C16.1 16.8 16 15.4 15.1 14.2C17.5 13.1 19.5 11.2 20.7 8.8C19.1 7.5 16.7 7.4 14.5 8.9C14.7 6.9 13.9 4.8 12 2.4Z"
            fill={`url(#${gradId})`}
          />
          <path
            d="M12.1 5.6V15.6M12.1 12.6L8.2 10.3M12.1 12.6L16 10.3"
            stroke="#f3fce2"
            strokeOpacity="0.45"
            strokeWidth="0.8"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}

interface SnowParticle {
  x: number;
  y: number;
  radius: number;
  vy: number;
  baseOpacity: number;
  freq1: number;
  amp1: number;
  phase1: number;
  freq2: number;
  amp2: number;
  phase2: number;
  breathFreq: number;
  breathPhase: number;
  age: number;
  fadeInDur: number;
}

interface CrystalParticle {
  x: number;
  y: number;
  radius: number;
  vy: number;
  baseOpacity: number;
  rotation: number;
  rotSpeed: number;
  freq: number;
  amp: number;
  phase: number;
  age: number;
  fadeInDur: number;
}

function createSnowParticle(
  width: number,
  height: number,
  initial: boolean,
): SnowParticle {
  const depthRoll = Math.random();
  let radius: number;
  let vy: number;
  let baseOpacity: number;

  if (depthRoll < 0.4) {
    // Far background flakes
    radius = randRange(2.8, 4.0);
    vy = randRange(18, 30);
    baseOpacity = randRange(0.65, 0.82);
  } else if (depthRoll < 0.85) {
    // Midground natural flakes
    radius = randRange(4.2, 6.4);
    vy = randRange(30, 50);
    baseOpacity = randRange(0.82, 0.98);
  } else {
    // Near foreground soft bokeh flakes (~15%)
    radius = randRange(6.8, 9.5);
    vy = randRange(46, 66);
    baseOpacity = randRange(0.5, 0.7);
  }

  return {
    x: randRange(-12, width + 12),
    y: initial ? randRange(0, height * 0.95) : randRange(-26, -8),
    radius,
    vy,
    baseOpacity,
    freq1: randRange(0.45, 1.05),
    amp1: randRange(8, 22),
    phase1: randRange(0, Math.PI * 2),
    freq2: randRange(0.9, 1.8),
    amp2: randRange(3, 9),
    phase2: randRange(0, Math.PI * 2),
    breathFreq: randRange(0.6, 1.3),
    breathPhase: randRange(0, Math.PI * 2),
    age: initial ? 0 : 10,
    fadeInDur: randRange(0.35, 0.75),
  };
}

function createCrystalParticle(
  width: number,
  height: number,
  slot: 0 | 1,
  initial: boolean,
): CrystalParticle {
  const minX = slot === 0 ? width * 0.12 : width * 0.56;
  const maxX = slot === 0 ? width * 0.42 : width * 0.88;
  return {
    x: randRange(minX, maxX),
    y: initial
      ? slot === 0
        ? randRange(height * 0.1, height * 0.38)
        : randRange(height * 0.24, height * 0.62)
      : randRange(-36, -16),
    radius: randRange(11, 14),
    vy: randRange(20, 30),
    baseOpacity: randRange(0.8, 0.95),
    rotation: randRange(0, Math.PI * 2),
    rotSpeed: randRange(0.18, 0.34) * (Math.random() < 0.5 ? 1 : -1),
    freq: randRange(0.38, 0.68),
    amp: randRange(12, 24),
    phase: randRange(0, Math.PI * 2),
    age: initial ? 0 : 10,
    fadeInDur: randRange(0.35, 0.75),
  };
}

function drawFeatheredFlake(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  alpha: number,
) {
  if (alpha <= 0.01) return;

  ctx.save();
  ctx.globalAlpha = alpha;

  // Soft frosty sky-mist contrast halo for visibility over light sky gradients
  const haloRadius = radius * 1.55;
  const haloGrad = ctx.createRadialGradient(x, y, 0, x, y, haloRadius);
  haloGrad.addColorStop(0, "rgba(48, 118, 186, 0.30)");
  haloGrad.addColorStop(0.52, "rgba(92, 160, 224, 0.14)");
  haloGrad.addColorStop(1, "rgba(92, 160, 224, 0)");
  ctx.fillStyle = haloGrad;
  ctx.beginPath();
  ctx.arc(x, y, haloRadius, 0, Math.PI * 2);
  ctx.fill();

  // Pure-white feathered snow body
  const bodyGrad = ctx.createRadialGradient(x, y, 0, x, y, radius);
  bodyGrad.addColorStop(0, "rgba(255, 255, 255, 1)");
  bodyGrad.addColorStop(0.52, "rgba(255, 255, 255, 0.96)");
  bodyGrad.addColorStop(0.78, "rgba(255, 255, 255, 0.45)");
  bodyGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawFrostedCrystal(
  ctx: CanvasRenderingContext2D,
  crystal: CrystalParticle,
  alpha: number,
) {
  if (alpha <= 0.01) return;

  const { x, y, radius, rotation } = crystal;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.globalAlpha = alpha;

  // Soft frosty contrast halo behind crystal
  const haloRadius = radius * 1.25;
  const haloGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, haloRadius);
  haloGrad.addColorStop(0, "rgba(40, 108, 176, 0.32)");
  haloGrad.addColorStop(0.58, "rgba(64, 134, 200, 0.14)");
  haloGrad.addColorStop(1, "rgba(64, 134, 200, 0)");
  ctx.fillStyle = haloGrad;
  ctx.beginPath();
  ctx.arc(0, 0, haloRadius, 0, Math.PI * 2);
  ctx.fill();

  // Bright white soft center glow
  const coreGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 0.45);
  coreGrad.addColorStop(0, "rgba(255, 255, 255, 1)");
  coreGrad.addColorStop(0.6, "rgba(255, 255, 255, 0.55)");
  coreGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = coreGrad;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.45, 0, Math.PI * 2);
  ctx.fill();

  // Crisp 6-fold white crystalline arms with double V-branches
  ctx.strokeStyle = "rgba(255, 255, 255, 0.98)";
  ctx.lineWidth = 1.35;
  ctx.lineCap = "round";
  ctx.beginPath();

  const b1 = radius * 0.54;
  const b1Len = radius * 0.24;
  const b2 = radius * 0.78;
  const b2Len = radius * 0.17;

  for (let i = 0; i < 6; i += 1) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 3);
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -radius);
    ctx.moveTo(0, -b1);
    ctx.lineTo(-b1Len, -b1 - b1Len * 0.75);
    ctx.moveTo(0, -b1);
    ctx.lineTo(b1Len, -b1 - b1Len * 0.75);
    ctx.moveTo(0, -b2);
    ctx.lineTo(-b2Len, -b2 - b2Len * 0.72);
    ctx.moveTo(0, -b2);
    ctx.lineTo(b2Len, -b2 - b2Len * 0.72);
    ctx.restore();
  }

  ctx.stroke();
  ctx.restore();
}

function WinterSnowfallCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId: number | null = null;
    let isVisible = true;
    let lastTime = performance.now();
    let elapsed = 0;

    let flakes: SnowParticle[] = [];
    let crystals: CrystalParticle[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const nextWidth = rect.width || canvas.parentElement?.clientWidth || 0;
      const nextHeight = rect.height || canvas.parentElement?.clientHeight || 0;
      if (nextWidth === 0 || nextHeight === 0) return;

      const prevWidth = width;
      const prevHeight = height;
      width = nextWidth;
      height = nextHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (flakes.length === 0) {
        flakes = Array.from({ length: 52 }, () =>
          createSnowParticle(width, height, true),
        );
        crystals = [
          createCrystalParticle(width, height, 0, true),
          createCrystalParticle(width, height, 1, true),
        ];
      } else if (prevWidth > 0 && prevHeight > 0) {
        const sx = width / prevWidth;
        const sy = height / prevHeight;
        for (const f of flakes) {
          f.x *= sx;
          f.y *= sy;
        }
        for (const c of crystals) {
          c.x *= sx;
          c.y *= sy;
        }
      }
    };

    const verticalEdgeFade = (y: number): number => {
      if (height <= 0) return 1;
      const ratio = y / height;
      if (ratio < 0) return 0;
      if (ratio < 0.08) return ratio / 0.08;
      if (ratio > 0.88) return Math.max(0, (1 - ratio) / 0.12);
      return 1;
    };

    const renderFrame = (now: number) => {
      rafId = null;
      if (!isVisible) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      const sharedBreeze = Math.sin(elapsed * 0.25) * 8;

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        f.age += dt;
        const flutter =
          Math.sin(elapsed * f.freq1 + f.phase1) * f.amp1 +
          Math.cos(elapsed * f.freq2 + f.phase2) * f.amp2;
        const breath = 0.88 + 0.12 * Math.sin(elapsed * f.breathFreq + f.breathPhase);

        f.x += (sharedBreeze + flutter) * dt;
        f.y += f.vy * breath * dt;

        if (f.x < -24) f.x = width + 20;
        else if (f.x > width + 24) f.x = -20;

        if (f.y > height + 20) {
          flakes[i] = createSnowParticle(width, height, false);
          continue;
        }

        const entryFade = Math.min(1, f.age / f.fadeInDur);
        const alpha = f.baseOpacity * verticalEdgeFade(f.y) * entryFade;
        drawFeatheredFlake(ctx, f.x, f.y, f.radius, alpha);
      }

      for (let i = 0; i < crystals.length; i += 1) {
        const c = crystals[i];
        c.age += dt;
        const drift = Math.sin(elapsed * c.freq + c.phase) * c.amp;

        c.x += (sharedBreeze * 0.65 + drift) * dt;
        c.y += c.vy * dt;
        c.rotation += c.rotSpeed * dt;

        if (c.x < -24) c.x = width + 20;
        else if (c.x > width + 24) c.x = -20;

        if (c.y > height + 28) {
          crystals[i] = createCrystalParticle(width, height, i as 0 | 1, false);
          continue;
        }

        const entryFade = Math.min(1, c.age / c.fadeInDur);
        const alpha = c.baseOpacity * verticalEdgeFade(c.y) * entryFade;
        drawFrostedCrystal(ctx, c, alpha);
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (rafId !== null || !isVisible) return;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(renderFrame);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    resize();
    startLoop();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        isVisible = visible;
        if (visible) startLoop();
        else stopLoop();
      },
      { threshold: 0 },
    );
    intersectionObserver.observe(canvas);

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full"
    />
  );
}

export function HeroSeasonalBreeze({
  wave,
  activeVariant,
}: {
  wave: SeasonalWave | null;
  activeVariant: MaxCureVariant;
}) {
  return (
    <>
      <AnimatePresence>
        {wave !== null && wave.particles.length > 0 && (
          <motion.div
            key={`seasonal-wave-${wave.key}`}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 overflow-hidden select-none"
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              transition: { duration: 0.45, ease: "easeOut" },
            }}
            exit={{
              opacity: 0,
              transition: { duration: 0.65, ease: "easeOut" },
            }}
          >
            {wave.particles.map((p, idx) => {
              const gradId = `seasonal-grad-${wave.key}-${idx}`;
              return (
                <motion.span
                  key={`${p.kind}-${wave.key}-${idx}`}
                  className="absolute block"
                  style={{
                    left: p.startLeft,
                    top: p.startTop,
                    width: p.size,
                    height: p.size,
                    filter: p.blurPx > 0 ? `blur(${p.blurPx}px)` : undefined,
                  }}
                  initial={{
                    opacity: 0,
                    x: p.xFrames[0],
                    y: p.yFrames[0],
                    rotate: p.startRotate,
                    scaleX: p.scaleXFrames[0],
                  }}
                  animate={{
                    opacity: [0, p.opacity, p.opacity, 0],
                    x: p.xFrames,
                    y: p.yFrames,
                    rotate: p.rotFrames,
                    scaleX: p.scaleXFrames,
                  }}
                  transition={{
                    opacity: {
                      duration: p.duration,
                      delay: p.delay,
                      times: [0, 0.1, 0.86, 1],
                      ease: "linear",
                    },
                    x: {
                      duration: p.duration,
                      delay: p.delay,
                      times: p.xTimes,
                      ease: "linear",
                    },
                    y: {
                      duration: p.duration,
                      delay: p.delay,
                      times: p.yTimes,
                      ease: "linear",
                    },
                    rotate: {
                      duration: p.duration,
                      delay: p.delay,
                      times: p.xTimes,
                      ease: "linear",
                    },
                    scaleX: {
                      duration: p.duration,
                      delay: p.delay,
                      times: p.xTimes,
                      ease: "linear",
                    },
                  }}
                >
                  {p.kind === "sakura" && (
                    <CherryBlossomPetal
                      gradId={gradId}
                      paletteIndex={p.paletteIndex}
                      shapeVariant={p.shapeVariant}
                    />
                  )}
                  {p.kind === "leaf" && (
                    <FreshGreenLeaf
                      gradId={gradId}
                      paletteIndex={p.paletteIndex}
                      shapeVariant={p.shapeVariant}
                    />
                  )}
                </motion.span>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeVariant === "365" && (
          <motion.div
            key="winter-snowfall"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              transition: { duration: 0.5, ease: "easeOut" },
            }}
            exit={{
              opacity: 0,
              transition: { duration: 0.7, ease: "easeOut" },
            }}
            className="pointer-events-none absolute inset-0 z-20 overflow-hidden select-none"
          >
            <WinterSnowfallCanvas />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
