"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import { PREMIUM_EASE } from "@/components/maxcure/MaxCureMotion";
import { cn } from "@/lib/utils";

export type MaxCureVariant = "Loop" | "Fresh" | "365";

const VARIANTS: readonly MaxCureVariant[] = ["Loop", "Fresh", "365"];

interface VariantVisualConfig {
  treeSrc: string;
  interiorSrc: string;
  videoSrc?: string;
  tagline: string;
  backdrop: string;
  streamPrimary: string;
  streamSecondary: string;
}

const VARIANT_CONFIG: Record<MaxCureVariant, VariantVisualConfig> = {
  Loop: {
    treeSrc: "/maxcure/hero-blossom-branch.webp",
    interiorSrc: "/maxcure/hero-maxcure-interior-ducted.webp",
    videoSrc: "/maxcure/Maxcure%20Loop.mp4",
    tagline:
      "Ducted indoor recirculation — whole-space purification built in.",
    backdrop:
      "radial-gradient(69.4% 71.4% at 48.6% 57.1%, #bce4ff 0%, #f7fbff 100%)",
    streamPrimary: "#2ea3dc",
    streamSecondary: "#7fd0ff",
  },
  Fresh: {
    treeSrc:
      "/maxcure/lush-evergreen-tree-with-full-canopy-isolated-transparent-background.webp",
    interiorSrc: "/maxcure/hero-maxcure-interior.webp",
    videoSrc: "/maxcure/Maxcure%20Fresh.mp4",
    tagline:
      "Filtered outdoor air brought in — cuts indoor CO₂ & stuffiness.",
    backdrop:
      "radial-gradient(69.4% 71.4% at 48.6% 57.1%, #c4f0e4 0%, #f5fcf9 100%)",
    streamPrimary: "#10b981",
    streamSecondary: "#38bdf8",
  },
  "365": {
    treeSrc: "/maxcure/majestic-pine-tree-symbol-resilience-longevity.webp",
    interiorSrc: "/maxcure/hero-maxcure-interior.webp",
    videoSrc: "/maxcure/365%20Maxcureee.mp4",
    tagline: "Year-round purified air — integrated heating & cooling.",
    backdrop:
      "radial-gradient(69.4% 71.4% at 48.6% 57.1%, #c9e2ff 0%, #f7faff 100%)",
    streamPrimary: "#288dd7",
    streamSecondary: "#f59e0b",
  },
};

interface SakuraPetalSpec {
  startLeft: string;
  startTop: string;
  xFrames: [string, string, string, string];
  yFrames: [string, string, string, string];
  size: number;
  startRotate: number;
  rotFrames: [number, number, number, number];
  delay: number;
  duration: number;
  opacity: number;
  blurPx: 0 | 0.6 | 1.2;
  paletteIndex: 0 | 1 | 2;
  shapeVariant: 0 | 1;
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

function randRange(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function generateRandomBlossomWave(): SakuraPetalSpec[] {
  const count = 12;
  const slotWidth = 90 / count;

  return Array.from({ length: count }, (_, idx) => {
    const startLeft = `${(4 + idx * slotWidth + randRange(0.5, slotWidth - 0.5)).toFixed(1)}%`;

    const blurPx: 0 | 0.6 | 1.2 =
      idx === 2 || idx === 9
        ? 1.2
        : idx % 3 === 0
          ? 0.6
          : 0;

    const size =
      blurPx === 1.2
        ? Math.round(randRange(14, 17))
        : blurPx === 0.6
          ? Math.round(randRange(10, 13))
          : Math.round(randRange(12, 16));

    const opacity =
      blurPx === 1.2
        ? Number(randRange(0.38, 0.48).toFixed(2))
        : blurPx === 0.6
          ? Number(randRange(0.4, 0.52).toFixed(2))
          : Number(randRange(0.48, 0.62).toFixed(2));

    const swaySign = Math.random() < 0.5 ? 1 : -1;
    const sway1 = Math.round(randRange(24, 58)) * swaySign;
    const sway2 = Math.round(randRange(24, 65)) * -swaySign;
    const sway3 = Math.round(randRange(24, 52)) * swaySign;

    const startRotate = Math.round(randRange(-35, 35));
    const rotDirection = Math.random() < 0.5 ? 1 : -1;
    const totalRot = Math.round(randRange(50, 120)) * rotDirection;
    const rotFrames: [number, number, number, number] = [
      startRotate,
      startRotate + Math.round(totalRot * 0.35),
      startRotate + Math.round(totalRot * 0.68),
      startRotate + totalRot,
    ];

    const delay = Number(randRange(0, 2.4).toFixed(2));
    const duration = Number(randRange(7.5, 11.5).toFixed(2));
    const paletteIndex = (idx % 3) as 0 | 1 | 2;
    const shapeVariant = (idx % 2) as 0 | 1;

    return {
      startLeft,
      startTop: "-6%",
      xFrames: ["0px", `${sway1}px`, `${sway2}px`, `${sway3}px`],
      yFrames: ["0vh", "36vh", "74vh", "114vh"],
      size,
      startRotate,
      rotFrames,
      delay,
      duration,
      opacity,
      blurPx,
      paletteIndex,
      shapeVariant,
    };
  });
}

function CherryBlossomPetal({
  gradId,
  paletteIndex,
  shapeVariant,
}: {
  gradId: string;
  paletteIndex: 0 | 1 | 2;
  shapeVariant: 0 | 1;
}) {
  const palette = SAKURA_PALETTES[paletteIndex];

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

function CherryBlossomBreeze({
  burstKey,
  petals,
}: {
  burstKey: number;
  petals: readonly SakuraPetalSpec[];
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden select-none"
    >
      {petals.map((p, idx) => (
        <motion.span
          key={`sakura-${burstKey}-${idx}`}
          className="absolute block"
          style={{
            left: p.startLeft,
            top: p.startTop,
            width: p.size,
            height: p.size,
            filter: p.blurPx > 0 ? `blur(${p.blurPx}px)` : undefined,
          }}
          initial={{
            opacity: p.opacity,
            x: p.xFrames[0],
            y: p.yFrames[0],
            rotate: p.startRotate,
            scaleX: 1,
          }}
          animate={{
            opacity: p.opacity,
            x: p.xFrames,
            y: p.yFrames,
            rotate: p.rotFrames,
            scaleX: [1, 0.72, 0.96, 0.78],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            times: [0, 0.33, 0.67, 1],
            ease: "linear",
          }}
        >
          <CherryBlossomPetal
            gradId={`sakura-grad-${burstKey}-${idx}`}
            paletteIndex={p.paletteIndex}
            shapeVariant={p.shapeVariant}
          />
        </motion.span>
      ))}
    </div>
  );
}

export interface MaxCureHeroProps {
  activeVariant?: MaxCureVariant;
  onVariantChange?: (variant: MaxCureVariant) => void;
}

/**
 * Hero section for MAXCure featuring wind-blown multi-tree transitions across
 * Loop, Fresh, and 365, live variant summary, and animated airflow streamlines.
 */
export function MaxCureHero({
  activeVariant,
  onVariantChange,
}: MaxCureHeroProps) {
  const [internalVariant, setInternalVariant] =
    useState<MaxCureVariant>("Loop");
  const prefersReducedMotion = useReducedMotion();

  const currentVariant = activeVariant ?? internalVariant;
  const config = VARIANT_CONFIG[currentVariant];
  const prevVariantRef = useRef<MaxCureVariant>(currentVariant);
  const burstCounterRef = useRef(0);
  const [blossomBurst, setBlossomBurst] = useState<{
    key: number;
    petals: SakuraPetalSpec[];
  } | null>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const [loadedVideoSrc, setLoadedVideoSrc] = useState<string | null>(null);

  const isVideoReady = Boolean(
    config.videoSrc && loadedVideoSrc === config.videoSrc,
  );

  useEffect(() => {
    if (!config.videoSrc || prefersReducedMotion) return;
    const video = heroVideoRef.current;
    if (!video) return;
    if (video.readyState >= 2) {
      setLoadedVideoSrc(config.videoSrc);
    }
    video.play().catch(() => {});
  }, [config.videoSrc, prefersReducedMotion]);

  useEffect(() => {
    if (prevVariantRef.current === currentVariant) return;
    prevVariantRef.current = currentVariant;
    if (prefersReducedMotion) return;

    burstCounterRef.current += 1;
    setBlossomBurst({
      key: burstCounterRef.current,
      petals: generateRandomBlossomWave(),
    });

    const timeoutId = window.setTimeout(() => {
      setBlossomBurst(null);
    }, 14500);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [currentVariant, prefersReducedMotion]);

  const handleSelect = (variant: MaxCureVariant) => {
    if (activeVariant === undefined) {
      setInternalVariant(variant);
    }
    onVariantChange?.(variant);
  };

  return (
    <section
      aria-label="MAXCure Hero"
      className="relative flex w-full flex-col items-center gap-[18px] overflow-hidden px-[22px] pt-[46px] pb-0 md:gap-[8px] md:px-6 md:pt-[22px] lg:gap-[10px] lg:pt-[26px]"
      style={{
        background: VARIANT_CONFIG.Loop.backdrop,
      }}
    >
      {/* Variant-tinted ambient backdrop wash */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        initial={false}
        animate={{ opacity: 1 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.6,
          ease: PREMIUM_EASE,
        }}
        style={{ background: config.backdrop }}
      />

      {/* Desktop-only subtle radial lens flare glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[20px] left-[6%] z-0 hidden h-[420px] w-[460px] -rotate-12 rounded-full opacity-55 mix-blend-screen blur-[64px] md:block"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,255,255,0.92) 0%, rgba(186,230,255,0.45) 45%, rgba(255,255,255,0) 75%)",
        }}
      />

      {/* Left subtle breeze-swaying tree */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[128px] left-[-195px] z-0 size-[306px] select-none md:top-auto md:bottom-[-115px] md:left-[-145px] md:size-[330px] lg:bottom-[-145px] lg:left-[-165px] lg:size-[390px] xl:bottom-[-165px] xl:left-[-175px] xl:size-[430px]"
      >
        <div className="size-full rotate-[11deg]">
          <motion.div
            className="relative size-full"
            style={{ transformOrigin: "30% 95%" }}
            initial={{ rotate: 0, x: 0 }}
            animate={
              prefersReducedMotion
                ? undefined
                : {
                  rotate: [0, 1.6, 0],
                  x: [0, 2.5, 0],
                }
            }
            transition={
              prefersReducedMotion
                ? undefined
                : {
                  duration: 7.5,
                  ease: "easeInOut",
                  repeat: Infinity,
                }
            }
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={`left-${currentVariant}`}
                className="relative size-full"
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: -10 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: 0, x: -10 }
                }
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.45,
                  ease: PREMIUM_EASE,
                }}
              >
                <Image
                  src={config.treeSrc}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 430px, (min-width: 768px) 360px, 306px"
                  priority
                  className="object-contain"
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Right subtle breeze-swaying tree */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[316px] right-[-145px] z-0 size-[253px] select-none md:top-[155px] md:right-[-200px] md:size-[380px] lg:top-[160px] lg:right-[-255px] lg:size-[480px] xl:top-[150px] xl:right-[-295px] xl:size-[560px]"
      >
        <div className="size-full -rotate-[10deg]">
          <motion.div
            className="relative size-full"
            style={{ transformOrigin: "70% 95%" }}
            initial={{ rotate: 0, x: 0 }}
            animate={
              prefersReducedMotion
                ? undefined
                : {
                  rotate: [0, -1.4, 0],
                  x: [0, -2, 0],
                }
            }
            transition={
              prefersReducedMotion
                ? undefined
                : {
                  duration: 8.5,
                  ease: "easeInOut",
                  repeat: Infinity,
                }
            }
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={`right-${currentVariant}`}
                className="relative size-full"
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: 10 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: 0, x: 10 }
                }
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.45,
                  ease: PREMIUM_EASE,
                }}
              >
                <Image
                  src={config.treeSrc}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 560px, (min-width: 768px) 440px, 253px"
                  priority
                  className="object-contain"
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {blossomBurst !== null && !prefersReducedMotion && (
        <CherryBlossomBreeze
          burstKey={blossomBurst.key}
          petals={blossomBurst.petals}
        />
      )}

      <motion.h1
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.65,
          ease: PREMIUM_EASE,
        }}
        className="relative z-10 w-full text-center text-[52px] font-semibold leading-[1.05] tracking-[-0.055em] text-[#154a71] md:max-w-[960px] md:text-[48px] md:leading-[1.06] md:tracking-[-0.03em] lg:text-[56px] xl:text-[62px]"
      >
        <span className="block bg-gradient-to-r from-[#154a71] via-[#288dd7] via-[79%] to-[#c9e8ff] to-[96%] bg-clip-text text-transparent">
          One Space
        </span>
        <span className="block">
          <span className="block md:inline">One Smart </span>
          <span className="block md:inline">Solution</span>
        </span>
      </motion.h1>

      <motion.p
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.6,
          delay: prefersReducedMotion ? 0 : 0.1,
          ease: PREMIUM_EASE,
        }}
        className="relative z-10 max-w-[220px] text-center text-[13px] font-normal leading-[1.39] text-[#52748c] md:max-w-[540px] md:text-[16px] md:leading-[1.5] lg:text-[17px]"
      >
        True HEPA and PHI Technology. Three ways to fit your space.
      </motion.p>

      <motion.div
        role="tablist"
        aria-label="MAXCure variants"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.6,
          delay: prefersReducedMotion ? 0 : 0.18,
          ease: PREMIUM_EASE,
        }}
        className="relative z-10 flex w-full items-center gap-[4px] rounded-full border border-[#ffffffe6] bg-[#ffffffa6] p-[5px] shadow-[0px_12px_36px_0px_rgba(57,136,181,0.10)] backdrop-blur-[11px] md:mt-[4px] md:max-w-[380px]"
      >
        {VARIANTS.map((variant) => {
          const isActive = currentVariant === variant;
          return (
            <button
              key={variant}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelect(variant)}
              className={cn(
                "relative flex-1 cursor-pointer rounded-full px-[10px] py-[10px] text-center text-[12px] font-medium leading-[1.65] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0985d2]/40 md:py-[8px] md:text-[13px]",
                isActive ? "text-[#0985d2] md:font-semibold" : "text-[#153954]",
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="maxcure-hero-variant-pill"
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-white shadow-[0_2px_8px_rgba(57,136,181,0.12)]"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 420, damping: 34 }
                  }
                />
              )}
              <span className="relative z-10">{variant}</span>
            </button>
          );
        })}
      </motion.div>

      {/* Live 1-line variant summary */}
      <div className="relative z-10 flex min-h-[36px] w-full items-center justify-center px-[8px] md:min-h-[20px]">
        <AnimatePresence mode="wait">
          <motion.p
            key={currentVariant}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.24,
              ease: PREMIUM_EASE,
            }}
            className="text-center text-[12px] font-medium leading-[1.4] text-[#1c5680] md:text-[13px]"
          >
            {config.tagline}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* MAXCure interior unit visual with animated airflow streamlines */}
      <div className="relative z-10 mt-[6px] flex w-full justify-center md:-mt-[4px] md:-mb-[25px] lg:-mt-[6px] lg:-mb-[29px] xl:-mt-[8px] xl:-mb-[32px]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-[48px] left-1/2 z-0 hidden -translate-x-1/2 select-none bg-gradient-to-b from-[#1f92c7] to-[#f5fbff] bg-clip-text text-[150px] font-semibold leading-none tracking-[-0.04em] text-transparent opacity-[0.14] md:-top-[10px] md:block md:text-[120px] lg:-top-[18px] lg:text-[155px] xl:-top-[24px] xl:text-[185px]"
        >
          MAXCure
        </span>
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.72,
            delay: prefersReducedMotion ? 0 : 0.25,
            ease: PREMIUM_EASE,
          }}
          className="relative z-10 aspect-[361/212] w-full max-w-[361px] overflow-hidden md:max-w-[580px] lg:max-w-[680px] xl:max-w-[740px]"
        >
          <motion.div
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : { opacity: [0.35, 0.65, 0.35] }
            }
            transition={
              prefersReducedMotion
                ? undefined
                : { duration: 5, ease: "easeInOut", repeat: Infinity }
            }
            className="pointer-events-none absolute top-[10%] left-[6%] h-[36%] w-[42%] rounded-full bg-[#50b8ff]/35 blur-[24px]"
          />
          <Image
            src={config.interiorSrc}
            alt="MAXCure integrated air purification system in an open-plan interior"
            width={722}
            height={424}
            sizes="(min-width: 1280px) 795px, (min-width: 768px) 660px, 390px"
            priority
            className="pointer-events-none relative z-10 -top-[2.78%] -left-[4.92%] h-[102.78%] w-[107.18%] max-w-none"
          />

          <AnimatePresence>
            {config.videoSrc && !prefersReducedMotion && (
              <motion.video
                key={config.videoSrc}
                ref={heroVideoRef}
                src={config.videoSrc}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                aria-label={`MAXCure ${currentVariant} animated airflow inside an open-plan interior`}
                onLoadedData={() => setLoadedVideoSrc(config.videoSrc ?? null)}
                onCanPlay={() => setLoadedVideoSrc(config.videoSrc ?? null)}
                initial={{ opacity: 0 }}
                animate={{ opacity: isVideoReady ? 1 : 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: PREMIUM_EASE }}
                className="pointer-events-none absolute -top-[2.78%] -left-[4.92%] z-20 h-[102.78%] w-[107.18%] max-w-none object-fill"
                style={
                  {
                    maskImage: `url('${config.interiorSrc}')`,
                    WebkitMaskImage: `url('${config.interiorSrc}')`,
                    maskSize: "100% 100%",
                    WebkitMaskSize: "100% 100%",
                    maskRepeat: "no-repeat",
                    WebkitMaskRepeat: "no-repeat",
                    maskMode: "alpha",
                  } as CSSProperties
                }
              />
            )}
          </AnimatePresence>

          {!prefersReducedMotion && !config.videoSrc && (
            <svg
              viewBox="0 0 361 212"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 size-full"
            >
              <motion.path
                d="M36 78 C 82 78, 128 84, 186 96 C 238 106, 286 102, 326 92"
                stroke={config.streamPrimary}
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray="10 14"
                strokeOpacity="0.65"
                initial={{ strokeDashoffset: 0 }}
                animate={{ strokeDashoffset: -72 }}
                transition={{ duration: 2.6, ease: "linear", repeat: Infinity }}
              />
              <motion.path
                d="M36 86 C 95 96, 148 118, 214 120 C 266 122, 304 114, 330 106"
                stroke={config.streamSecondary}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeDasharray="8 16"
                strokeOpacity="0.6"
                initial={{ strokeDashoffset: 0 }}
                animate={{ strokeDashoffset: -72 }}
                transition={{ duration: 3.1, ease: "linear", repeat: Infinity }}
              />
              <motion.path
                d="M44 74 C 110 66, 178 68, 250 76 C 292 80, 318 78, 334 74"
                stroke={config.streamPrimary}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray="6 14"
                strokeOpacity="0.45"
                initial={{ strokeDashoffset: 0 }}
                animate={{ strokeDashoffset: -60 }}
                transition={{ duration: 2.9, ease: "linear", repeat: Infinity }}
              />
            </svg>
          )}
        </motion.div>
      </div>
    </section>
  );
}
