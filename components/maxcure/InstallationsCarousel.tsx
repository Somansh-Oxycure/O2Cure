"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

import {
  PREMIUM_EASE,
  SectionReveal,
} from "@/components/maxcure/MaxCureMotion";

interface InstallationPhoto {
  src: string;
  alt: string;
  imageClassName?: string;
}

const INSTALLATION_PHOTOS: readonly InstallationPhoto[] = [
  {
    src: "/maxcure/Maxcuree_installation.png",
    alt: "Commercial MAXCure air purification system mounted on a brick wall above glass studio doors",
    imageClassName: "object-cover object-center",
  },
  {
    src: "/maxcure/installation-1.png",
    alt: "Modern soffit-mounted MAXCure HVAC air purification unit",
    imageClassName: "object-cover object-center",
  },
  {
    src: "/maxcure/maxcure_installation_2.png",
    alt: "Ceiling-mounted MAXCure unit integrated with perforated architectural trays",
    imageClassName: "object-cover object-center",
  },
  {
    src: "/maxcure/installation-2.png",
    alt: "Exterior brick-wall MAXCure unit connected to insulated fresh-air ducting",
    imageClassName: "object-cover object-center",
  },
  {
    src: "/maxcure/installation-4.png",
    alt: "Flush circular MAXCure air diffuser integrated cleanly into a wooden window frame",
    imageClassName: "object-cover object-center",
  },
  {
    src: "/maxcure/maxcure_installation_3.jpeg",
    alt: "Close-up of MAXCure duct intake mesh and internal multi-stage pleated filter",
    imageClassName: "object-cover object-center scale-[1.14]",
  },
];

/**
 * Section 7: Permanent, infinitely rotating real-world MAXCure installation
 * showcase with tap-to-inspect lightbox modal.
 */
export function InstallationsCarousel() {
  const [isPaused, setIsPaused] = useState(false);
  const [activePhoto, setActivePhoto] = useState<InstallationPhoto | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!activePhoto) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActivePhoto(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePhoto]);

  return (
    <section
      id="installation"
      aria-label="MAXCure in action"
      className="relative w-full scroll-mt-[84px] overflow-hidden bg-white py-[56px] md:py-16 lg:py-20"
    >
      <SectionReveal className="px-[22px] md:mx-auto md:max-w-[1040px] md:px-6 md:text-center lg:max-w-[1080px]">
        <h2 className="text-[30px] font-bold leading-[1.14] tracking-[-0.03em] text-[#153954] md:text-[34px] lg:text-[40px]">
          MAXCure in{" "}
          <span className="inline-block bg-[#d6f5ff] px-[8px] py-[1px] text-[#153954]">
            action
          </span>
        </h2>
        <p className="mt-[10px] text-[14.5px] font-normal leading-[1.6] text-[#52748c] md:mx-auto md:mt-[12px] md:max-w-[540px] md:text-[15.5px]">
          A closer look at how the system integrates into real spaces.
        </p>
      </SectionReveal>

      <SectionReveal delay={0.05}>
        <div
          className="relative mt-[28px] w-full overflow-hidden bg-[#0a375d] pt-[26px] pb-[18px] md:mt-[32px] md:pt-[32px] md:pb-[22px]"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[40px] -left-[80px] h-[120px] w-[200px] rounded-full bg-[#3898e0]/35 blur-[42px]"
          />

          <div
            className="relative z-10 flex w-max items-center motion-reduce:animate-none"
            style={{
              animation: "marquee-left 34s linear infinite",
              animationPlayState: isPaused || activePhoto ? "paused" : "running",
            }}
          >
            <div className="flex shrink-0 items-center gap-[16px] pr-[16px] md:gap-[18px] md:pr-[18px] lg:gap-[22px] lg:pr-[22px]">
              {INSTALLATION_PHOTOS.map((photo) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setActivePhoto(photo)}
                  aria-label={`Inspect ${photo.alt}`}
                  className="relative h-[155px] w-[256px] shrink-0 cursor-pointer overflow-hidden rounded-[10px] shadow-[0_10px_24px_rgba(4,20,38,0.35)] transition-transform duration-300 active:scale-[0.98] md:h-[210px] md:w-[320px] md:rounded-[14px] md:hover:scale-[1.02] lg:h-[235px] lg:w-[360px]"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 360px, (min-width: 768px) 320px, 256px"
                    className={photo.imageClassName ?? "object-cover object-center"}
                  />
                </button>
              ))}
            </div>

            <div
              aria-hidden="true"
              className="flex shrink-0 items-center gap-[16px] pr-[16px] md:gap-[18px] md:pr-[18px] lg:gap-[22px] lg:pr-[22px]"
            >
              {INSTALLATION_PHOTOS.map((photo) => (
                <button
                  key={`dup-${photo.src}`}
                  type="button"
                  tabIndex={-1}
                  onClick={() => setActivePhoto(photo)}
                  className="relative h-[155px] w-[256px] shrink-0 cursor-pointer overflow-hidden rounded-[10px] shadow-[0_10px_24px_rgba(4,20,38,0.35)] transition-transform duration-300 active:scale-[0.98] md:h-[210px] md:w-[320px] md:rounded-[14px] md:hover:scale-[1.02] lg:h-[235px] lg:w-[360px]"
                >
                  <Image
                    src={photo.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 360px, (min-width: 768px) 320px, 256px"
                    className={photo.imageClassName ?? "object-cover object-center"}
                  />
                </button>
              ))}
            </div>
          </div>

          <p className="relative z-10 mt-[14px] text-center text-[11px] font-medium text-[#b5dcfa]/80 md:mt-[16px] md:text-[12px]">
            Tap any installation to inspect
          </p>
        </div>
      </SectionReveal>

      <SectionReveal
        delay={0.1}
        className="mt-[26px] px-[22px] md:mx-auto md:mt-[28px] md:max-w-[1040px] md:px-6 lg:max-w-[1080px]"
      >
        <p className="text-[15px] font-medium leading-[1.6] tracking-[0.01em] text-[#52748c] md:text-[14.5px] md:leading-[1.65] lg:text-[15px]">
          <strong className="font-semibold text-[#153954]">MAXCure </strong>
          brings advanced air purification into the very fabric of your space.
          With a precisely engineered opening, the system blends seamlessly into
          your walls, preserving the aesthetics and openness of your interiors.
          Designed to maximise performance while minimising its physical
          presence, MAXCure makes cleaner air an effortless part of everyday
          living.
        </p>
      </SectionReveal>

      <AnimatePresence>
        {activePhoto && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.alt}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
            onClick={() => setActivePhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#061c33]/85 p-[20px] backdrop-blur-md"
          >
            <motion.div
              initial={
                prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }
              }
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.26,
                ease: PREMIUM_EASE,
              }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-[420px] flex-col items-center gap-[14px] md:max-w-[740px] lg:max-w-[820px]"
            >
              <button
                type="button"
                aria-label="Close installation preview"
                onClick={() => setActivePhoto(null)}
                className="self-end inline-flex size-[36px] cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <X className="size-[18px]" aria-hidden="true" />
              </button>

              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                width={1024}
                height={620}
                className="max-h-[75vh] w-full rounded-[14px] object-contain shadow-2xl"
              />

              <p className="text-center text-[13px] font-medium leading-[1.5] text-white/90">
                {activePhoto.alt}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
