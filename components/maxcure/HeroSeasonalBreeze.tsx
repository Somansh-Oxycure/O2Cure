"use client";

import { AnimatePresence, motion } from "framer-motion";

import type { MaxCureVariant } from "@/components/maxcure/MaxCureHero";

export type SeasonalParticleKind = "sakura" | "leaf" | "snow" | "crystal";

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

const LEAF_PALETTES: readonly [
  { from: string; mid: string; to: string },
  { from: string; mid: string; to: string },
  { from: string; mid: string; to: string },
  { from: string; mid: string; to: string },
] = [
  { from: "#fef08a", mid: "#f5b841", to: "#d97706" },
  { from: "#fde68a", mid: "#f59e56", to: "#c96a2b" },
  { from: "#e9f5b3", mid: "#c5d86d", to: "#7c9a3d" },
  { from: "#fed7aa", mid: "#ea8c55", to: "#b8562b" },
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
  const x1 = Math.round(netDrift * 0.32 + randRange(meanderMin, meanderMax) * dir1);
  const x2 = Math.round(netDrift * 0.68 + randRange(meanderMin, meanderMax) * dir2);
  const x3 = Math.round(netDrift + randRange(meanderMin * 0.7, meanderMax * 0.9) * dir3);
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

function generateAutumnSummerWave(): SeasonalParticleSpec[] {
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
      blurPx === 1.2
        ? Number(randRange(0.36, 0.46).toFixed(2))
        : blurPx === 0.6
          ? Number(randRange(0.38, 0.5).toFixed(2))
          : Number(randRange(0.44, 0.58).toFixed(2));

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

function generateWinterWave(): SeasonalParticleSpec[] {
  const count = 42;
  const crystalCount = 6;
  const slotWidth = 92 / count;
  const slots = shuffledIndices(count);
  const crystalPositions = new Set(shuffledIndices(count).slice(0, crystalCount));

  return Array.from({ length: count }, (_, idx) => {
    const slot = slots[idx];
    const startLeft = `${(3 + slot * slotWidth + randRange(0.15, Math.max(0.35, slotWidth - 0.15))).toFixed(1)}%`;
    const isCrystal = crystalPositions.has(idx);

    if (isCrystal) {
      const startRotate = Math.round(randRange(0, 90));
      const rotDirection = Math.random() < 0.5 ? 1 : -1;
      const totalRot = Math.round(randRange(85, 190)) * rotDirection;

      return {
        kind: "crystal",
        startLeft,
        startTop: randomStartTop(),
        xFrames: randomOrganicXFrames(12, 34),
        yFrames: ["0vh", "36vh", "74vh", "114vh"],
        xTimes: randomTimes(0.22, 0.44, 0.56, 0.8),
        yTimes: randomTimes(0.28, 0.4, 0.62, 0.76),
        size: Math.round(randRange(17, 23)),
        startRotate,
        rotFrames: [
          startRotate,
          startRotate + Math.round(totalRot * randRange(0.26, 0.42)),
          startRotate + Math.round(totalRot * randRange(0.58, 0.78)),
          startRotate + totalRot,
        ],
        scaleXFrames: [1, 0.92, 1, 0.94],
        delay: randomDelay(idx, count),
        duration: Number(randRange(8.5, 14.5).toFixed(2)),
        opacity: Number(randRange(0.8, 0.96).toFixed(2)),
        blurPx: 0,
        paletteIndex: 0,
        shapeVariant: 0,
      };
    }

    const blurRoll = Math.random();
    const blurPx = blurRoll < 0.2 ? 1.2 : blurRoll < 0.52 ? 0.6 : 0;

    const size =
      blurPx === 1.2
        ? Math.round(randRange(14, 18))
        : blurPx === 0.6
          ? Math.round(randRange(11, 15))
          : Math.round(randRange(10, 14));

    const opacity =
      blurPx > 0
        ? Number(randRange(0.62, 0.85).toFixed(2))
        : Number(randRange(0.78, 0.98).toFixed(2));

    const startRotate = Math.round(randRange(0, 90));
    const rotDirection = Math.random() < 0.5 ? 1 : -1;
    const totalRot = Math.round(randRange(35, 110)) * rotDirection;

    return {
      kind: "snow",
      startLeft,
      startTop: randomStartTop(),
      xFrames: randomOrganicXFrames(10, 32),
      yFrames: ["0vh", "36vh", "74vh", "114vh"],
      xTimes: randomTimes(0.22, 0.44, 0.56, 0.8),
      yTimes: randomTimes(0.28, 0.4, 0.62, 0.76),
      size,
      startRotate,
      rotFrames: [
        startRotate,
        startRotate + Math.round(totalRot * randRange(0.28, 0.44)),
        startRotate + Math.round(totalRot * randRange(0.6, 0.8)),
        startRotate + totalRot,
      ],
      scaleXFrames: [1, 1, 1, 1],
      delay: randomDelay(idx, count),
      duration: Number(randRange(7.0, 14.5).toFixed(2)),
      opacity,
      blurPx,
      paletteIndex: 0,
      shapeVariant: (Math.random() < 0.5 ? 0 : 1) as 0 | 1,
    };
  });
}

export function generateSeasonalWave(
  variant: MaxCureVariant,
): SeasonalParticleSpec[] {
  if (variant === "Fresh") return generateAutumnSummerWave();
  if (variant === "365") return generateWinterWave();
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

function AutumnSummerLeaf({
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
          {/* Slender willow/birch leaf */}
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
            stroke="#fffbeb"
            strokeOpacity="0.45"
            strokeWidth="0.8"
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          {/* Soft organic 3-lobed warm autumn leaf */}
          <path
            d="M12 2.4C10.4 4.8 9.6 6.9 9.8 8.9C7.6 7.4 5.2 7.5 3.6 8.8C4.8 11.2 6.8 13.1 9.2 14.2C8.3 15.4 8.2 16.8 9.2 17.9C10.2 17.5 11.1 16.8 11.8 16L11.7 21.3C12 21.4 12.3 21.4 12.6 21.3L12.5 16C13.2 16.8 14.1 17.5 15.1 17.9C16.1 16.8 16 15.4 15.1 14.2C17.5 13.1 19.5 11.2 20.7 8.8C19.1 7.5 16.7 7.4 14.5 8.9C14.7 6.9 13.9 4.8 12 2.4Z"
            fill={`url(#${gradId})`}
          />
          <path
            d="M12.1 5.6V15.6M12.1 12.6L8.2 10.3M12.1 12.6L16 10.3"
            stroke="#fffbeb"
            strokeOpacity="0.45"
            strokeWidth="0.8"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}

function SnowFlake({ shapeVariant }: { shapeVariant: 0 | 1 }) {
  if (shapeVariant === 0) {
    const arms = [0, 60, 120, 180, 240, 300];
    return (
      <svg viewBox="0 0 24 24" fill="none" className="size-full">
        <g stroke="#ffffff" strokeWidth="1.35" strokeLinecap="round">
          {arms.map((angle) => (
            <g key={angle} transform={`rotate(${angle} 12 12)`}>
              <line x1="12" y1="12" x2="12" y2="2.8" />
              <path d="M12 6.6L9.7 4.9M12 6.6L14.3 4.9" />
            </g>
          ))}
        </g>
        <polygon points="12,9.8 13.8,12 12,14.2 10.2,12" fill="#ffffff" />
      </svg>
    );
  }

  const primaryArms = [0, 90, 180, 270];
  const diagonalArms = [45, 135, 225, 315];

  return (
    <svg viewBox="0 0 24 24" fill="none" className="size-full">
      <g stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round">
        {primaryArms.map((angle) => (
          <line
            key={angle}
            x1="12"
            y1="12"
            x2="12"
            y2="2.6"
            transform={`rotate(${angle} 12 12)`}
          />
        ))}
        {diagonalArms.map((angle) => (
          <line
            key={angle}
            x1="12"
            y1="12"
            x2="12"
            y2="5.6"
            transform={`rotate(${angle} 12 12)`}
          />
        ))}
      </g>
      <polygon
        points="12,7.8 13.1,10.9 16.2,12 13.1,13.1 12,16.2 10.9,13.1 7.8,12 10.9,10.9"
        fill="#ffffff"
      />
    </svg>
  );
}

function IceCrystal({ gradId }: { gradId: string }) {
  const arms = [0, 60, 120, 180, 240, 300];

  return (
    <svg viewBox="0 0 24 24" fill="none" className="size-full">
      <defs>
        <linearGradient id={gradId} x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="65%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#f0f7ff" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${gradId})`} strokeWidth="1.3" strokeLinecap="round">
        {arms.map((angle) => (
          <g key={angle} transform={`rotate(${angle} 12 12)`}>
            <line x1="12" y1="12" x2="12" y2="2.6" />
            <path d="M12 5.9L9.8 4.4M12 5.9L14.2 4.4" />
            <path d="M12 8.7L10.3 7.5M12 8.7L13.7 7.5" />
          </g>
        ))}
        <polygon
          points="12,9.7 14,10.85 14,13.15 12,14.3 10,13.15 10,10.85"
          fill="#ffffff"
          fillOpacity="0.8"
        />
      </g>
    </svg>
  );
}

function buildParticleFilter(p: SeasonalParticleSpec): string | undefined {
  const filters: string[] = [];
  if (p.blurPx > 0) {
    filters.push(`blur(${p.blurPx}px)`);
  }
  if (p.kind === "snow") {
    if (p.blurPx === 0) {
      filters.push("drop-shadow(0 0 2px rgba(24, 78, 128, 0.34))");
      filters.push("drop-shadow(0 1px 2px rgba(21, 57, 84, 0.28))");
    } else {
      filters.push("drop-shadow(0 0 2px rgba(24, 78, 128, 0.24))");
    }
  } else if (p.kind === "crystal") {
    filters.push("drop-shadow(0 0 2.5px rgba(24, 78, 128, 0.38))");
    filters.push("drop-shadow(0 1px 2.5px rgba(21, 57, 84, 0.30))");
  }
  return filters.length > 0 ? filters.join(" ") : undefined;
}

export function HeroSeasonalBreeze({ wave }: { wave: SeasonalWave | null }) {
  return (
    <AnimatePresence>
      {wave !== null && (
        <motion.div
          key={`seasonal-wave-${wave.key}`}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden select-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.45, ease: "easeOut" } }}
          exit={{ opacity: 0, transition: { duration: 0.65, ease: "easeOut" } }}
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
                  filter: buildParticleFilter(p),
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
                  <AutumnSummerLeaf
                    gradId={gradId}
                    paletteIndex={p.paletteIndex}
                    shapeVariant={p.shapeVariant}
                  />
                )}
                {p.kind === "snow" && (
                  <SnowFlake shapeVariant={p.shapeVariant} />
                )}
                {p.kind === "crystal" && <IceCrystal gradId={gradId} />}
              </motion.span>
            );
          })}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
