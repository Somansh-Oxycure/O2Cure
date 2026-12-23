"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import {
  HeroSeasonalBreeze,
  generateSeasonalWave,
  type SeasonalWave,
} from "@/components/maxcure/HeroSeasonalBreeze";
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
    tagline: "Ducted recirculation for whole-space purification.",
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
    tagline: "Filtered fresh air reduces CO₂ and stuffiness.",
    backdrop:
      "radial-gradient(69.4% 71.4% at 48.6% 57.1%, #c4f0e4 0%, #f5fcf9 100%)",
    streamPrimary: "#10b981",
    streamSecondary: "#38bdf8",
  },
  "365": {
    treeSrc: "/maxcure/hero-pine-tree-snow.webp",
    interiorSrc: "/maxcure/hero-maxcure-interior.webp",
    videoSrc: "/maxcure/365%20Maxcureee.mp4",
    tagline: "Year-round air purification with heating & cooling.",
    backdrop:
      "radial-gradient(69.4% 71.4% at 48.6% 57.1%, #c9e2ff 0%, #f7faff 100%)",
    streamPrimary: "#288dd7",
    streamSecondary: "#f59e0b",
  },
};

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
  const burstCounterRef = useRef(0);
  const [seasonalWave, setSeasonalWave] = useState<SeasonalWave | null>(null);
  const videoRefs = useRef<
    Partial<Record<MaxCureVariant, HTMLVideoElement | null>>
  >({});
  const [readyVideos, setReadyVideos] = useState<
    Partial<Record<MaxCureVariant, boolean>>
  >({});

  const markVideoReady = (variant: MaxCureVariant) => {
    setReadyVideos((prev) =>
      prev[variant] ? prev : { ...prev, [variant]: true },
    );
  };

  useEffect(() => {
    if (prefersReducedMotion) return;
    const activeVideo = videoRefs.current[currentVariant];
    if (activeVideo) {
      if (activeVideo.readyState >= 2) {
        markVideoReady(currentVariant);
      }
      activeVideo.play().catch(() => { });
    }

    const pauseTimer = window.setTimeout(() => {
      VARIANTS.forEach((variant) => {
        if (variant !== currentVariant) {
          videoRefs.current[variant]?.pause();
        }
      });
    }, 800);

    return () => {
      window.clearTimeout(pauseTimer);
    };
  }, [currentVariant, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion || currentVariant === "365") {
      setSeasonalWave(null);
      return;
    }

    burstCounterRef.current += 1;
    setSeasonalWave({
      key: burstCounterRef.current,
      variant: currentVariant,
      particles: generateSeasonalWave(currentVariant),
    });

    const timeoutId = window.setTimeout(() => {
      setSeasonalWave(null);
    }, 21000);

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
      className="relative flex w-full flex-col items-center gap-[15px] overflow-hidden px-[22px] pt-[34px] pb-0 md:gap-[8px] md:px-6 md:pt-[22px] lg:gap-[10px] lg:pt-[26px]"
      style={{
        background: VARIANT_CONFIG.Loop.backdrop,
      }}
    >
      {/* Variant-tinted ambient backdrop wash (smooth crossfade) */}
      <AnimatePresence initial={false}>
        <motion.div
          key={`backdrop-${currentVariant}`}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.8,
            ease: "easeInOut",
          }}
          style={{ background: config.backdrop }}
        />
      </AnimatePresence>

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
        className="pointer-events-none absolute top-[2px] left-[-180px] z-0 size-[270px] select-none md:top-auto md:bottom-[-122px] md:left-[-155px] md:size-[415px] lg:bottom-[-155px] lg:left-[-180px] lg:size-[500px] xl:bottom-[-175px] xl:left-[-195px] xl:size-[565px]"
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
            {VARIANTS.map((variant) => {
              const isActive = variant === currentVariant;
              return (
                <motion.div
                  key={`left-${variant}`}
                  className="absolute inset-0 will-change-transform"
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 0,
                    x: isActive ? 0 : -14,
                    scale: isActive ? 1 : 0.985,
                  }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.75,
                    ease: PREMIUM_EASE,
                  }}
                >
                  <Image
                    src={VARIANT_CONFIG[variant].treeSrc}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 565px, (min-width: 1024px) 500px, (min-width: 768px) 415px, 270px"
                    priority
                    className="object-contain"
                  />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Right subtle breeze-swaying tree */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[300px] right-[-175px] z-0 size-[290px] select-none md:top-[95px] md:right-[-265px] md:size-[520px] lg:top-[85px] lg:right-[-335px] lg:size-[650px] xl:top-[70px] xl:right-[-390px] xl:size-[750px]"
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
            {VARIANTS.map((variant) => {
              const isActive = variant === currentVariant;
              return (
                <motion.div
                  key={`right-${variant}`}
                  className="absolute inset-0 will-change-transform"
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 0,
                    x: isActive ? 0 : 14,
                    scale: isActive ? 1 : 0.985,
                  }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.75,
                    ease: PREMIUM_EASE,
                  }}
                >
                  <Image
                    src={VARIANT_CONFIG[variant].treeSrc}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 750px, (min-width: 1024px) 650px, (min-width: 768px) 520px, 290px"
                    priority
                    className="object-contain"
                  />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {!prefersReducedMotion && (
        <HeroSeasonalBreeze wave={seasonalWave} activeVariant={currentVariant} />
      )}

      <motion.h1
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.65,
          ease: PREMIUM_EASE,
        }}
        className="relative z-10 w-full text-center text-[52px] font-bold leading-[1.05] tracking-[-0.055em] text-[#153954] md:max-w-[960px] md:text-[48px] md:leading-[1.06] md:tracking-[-0.03em] lg:text-[56px] xl:text-[62px]"
      >
        <span className="block bg-gradient-to-r from-[#154a71] via-[#288dd7] via-[79%] to-[#c9e8ff] to-[96%] bg-clip-text text-transparent">
          One Space
        </span>
        <span className="block">
          <span className="block md:inline">One Smart </span>
          <span className="block md:inline">Solution</span>
        </span>
      </motion.h1>

      {/* <motion.p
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
      </motion.p> */}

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
      <div className="relative z-10 flex min-h-[26px] w-full items-center justify-center px-[8px] md:min-h-[20px]">
        <AnimatePresence mode="wait">
          <motion.p
            key={currentVariant}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.35,
              ease: PREMIUM_EASE,
            }}
            className="max-w-[290px] text-center text-[12px] font-medium leading-[1.4] text-[#1c5680] md:max-w-none md:text-[13px]"
          >
            {config.tagline}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* MAXCure interior unit visual with animated airflow streamlines */}
      <div className="relative z-10 mt-[4px] -mb-[16px] flex w-full justify-center md:-mt-[4px] md:-mb-[25px] lg:-mt-[6px] lg:-mb-[29px] xl:-mt-[8px] xl:-mb-[32px]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-[28px] left-1/2 z-0 hidden -translate-x-1/2 select-none whitespace-nowrap bg-gradient-to-b from-[#1f92c7] to-[#f5fbff] bg-clip-text text-[150px] font-semibold leading-none tracking-[-0.04em] text-transparent opacity-[0.14] md:-top-[6px] md:block md:text-[165px] lg:-top-[14px] lg:text-[220px] xl:-top-[24px] xl:text-[275px]"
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
          {/* Crossfading interior base images */}
          {VARIANTS.map((variant) => {
            const isActive = variant === currentVariant;
            return (
              <motion.div
                key={`interior-${variant}`}
                initial={false}
                animate={{ opacity: isActive ? 1 : 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.7,
                  ease: PREMIUM_EASE,
                }}
                className="pointer-events-none absolute -top-[2.78%] -left-[4.92%] z-10 h-[102.78%] w-[107.18%] will-change-[opacity]"
              >
                <Image
                  src={VARIANT_CONFIG[variant].interiorSrc}
                  alt={
                    isActive
                      ? "MAXCure integrated air purification system in an open-plan interior"
                      : ""
                  }
                  width={722}
                  height={424}
                  sizes="(min-width: 1280px) 795px, (min-width: 768px) 660px, 390px"
                  priority
                  className="size-full max-w-none"
                />
              </motion.div>
            );
          })}

          {/* Preloaded, crossfading variant airflow videos */}
          {!prefersReducedMotion &&
            VARIANTS.map((variant) => {
              const variantConfig = VARIANT_CONFIG[variant];
              if (!variantConfig.videoSrc) return null;
              const isActive = variant === currentVariant;
              const isReady = Boolean(readyVideos[variant]);
              return (
                <motion.video
                  key={`video-${variant}`}
                  ref={(el) => {
                    videoRefs.current[variant] = el;
                  }}
                  src={variantConfig.videoSrc}
                  autoPlay={isActive}
                  loop
                  muted
                  playsInline
                  preload="auto"
                  aria-label={`MAXCure ${variant} animated airflow inside an open-plan interior`}
                  aria-hidden={!isActive}
                  onLoadedData={() => markVideoReady(variant)}
                  onCanPlay={() => markVideoReady(variant)}
                  initial={false}
                  animate={{ opacity: isActive && isReady ? 1 : 0 }}
                  transition={{
                    duration: 0.7,
                    ease: PREMIUM_EASE,
                  }}
                  className="pointer-events-none absolute -top-[2.78%] -left-[4.92%] z-20 h-[102.78%] w-[107.18%] max-w-none object-fill will-change-[opacity]"
                  style={
                    {
                      maskImage: `url('${variantConfig.interiorSrc}')`,
                      WebkitMaskImage: `url('${variantConfig.interiorSrc}')`,
                      maskSize: "100% 100%",
                      WebkitMaskSize: "100% 100%",
                      maskRepeat: "no-repeat",
                      WebkitMaskRepeat: "no-repeat",
                      maskMode: "alpha",
                    } as CSSProperties
                  }
                />
              );
            })}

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

          {/* O2Cure unit front-panel logo badge (pixel-aligned to image/video frame) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-[2.78%] -left-[4.92%] z-30 h-[102.78%] w-[107.18%] select-none"
          >
            <Image
              src="/maxcure/O2CURE-Logo-No-Tagline.svg"
              alt=""
              width={1254}
              height={1150}
              priority
              className="absolute top-[16.8%] left-[15.9%] h-[6.2%] w-auto -translate-y-1/2 object-contain opacity-[0.94] drop-shadow-[0_1px_2px_rgba(0,18,52,0.45)]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
