"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { SectionReveal } from "@/components/maxcure/MaxCureMotion";

/**
 * Section 9: Layer-by-layer filtration breakdown showcasing the multi-stage
 * air filtration video inside MAXCure.
 */
export function FiltrationProcess() {
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isInView = useInView(videoContainerRef, { amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();
  const [userPaused, setUserPaused] = useState<boolean | null>(null);

  const isPaused = userPaused ?? Boolean(prefersReducedMotion);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isInView && !isPaused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isInView, isPaused]);

  const handleTogglePlayback = () => {
    setUserPaused(!isPaused);
  };

  return (
    <section
      id="filtration"
      aria-label="Filtration process"
      className="relative z-0 w-full scroll-mt-[84px] overflow-hidden bg-white pt-[64px] pb-0 md:pt-16 lg:pt-20"
    >
      <SectionReveal className="relative z-10 px-[22px] md:mx-auto md:max-w-[1040px] md:px-6 md:text-center lg:max-w-[1080px]">
        <p className="text-[10px] font-semibold uppercase leading-[1.65] tracking-[0.06em] text-[#0879bd] md:text-[11.5px] md:tracking-[0.14em]">
          FILTRATION PROCESS
        </p>
        <h2 className="mt-[10px] text-[32px] font-semibold leading-[1.13] tracking-[-0.02em] text-[#153954] md:mt-[10px] md:text-[32px] md:leading-[1.15] lg:text-[38px]">
          Layer by layer
        </h2>
        <p className="mt-[10px] text-[15px] font-normal leading-[1.65] text-[#52748c] md:mx-auto md:mt-[10px] md:max-w-[520px] md:text-[15px]">
          Explore the filtration components inside MAXCure.
        </p>
      </SectionReveal>

      <div className="relative z-10 mt-[24px] w-full overflow-hidden bg-[#0a375d] px-[18px] py-[28px] md:mt-[32px] md:px-6 md:py-12 lg:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[12%] -left-[120px] hidden h-[280px] w-[300px] rounded-full bg-[#2ea3dc]/25 blur-[90px] md:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[120px] bottom-[8%] hidden h-[280px] w-[300px] rounded-full bg-[#3898e0]/25 blur-[90px] md:block"
        />

        <SectionReveal delay={0.08}>
          <div
            ref={videoContainerRef}
            className="relative mx-auto w-full overflow-hidden rounded-[18px] bg-[#061c33] shadow-[0px_11px_18px_-8px_rgba(14,50,86,0.35)] md:max-w-[680px] md:rounded-[24px] md:shadow-[0px_28px_56px_-18px_rgba(4,20,38,0.60)] md:ring-1 md:ring-white/15 lg:max-w-[740px]"
          >
            <video
              ref={videoRef}
              src="/maxcure/Air_filtration_stages.mp4"
              poster="/maxcure/filtration-cutaway.webp"
              loop
              muted
              playsInline
              preload="metadata"
              aria-label="MAXCure multi-stage air filtration layers video"
              className="block h-auto w-full object-cover"
            />

            <button
              type="button"
              onClick={handleTogglePlayback}
              aria-label={
                isPaused
                  ? "Play filtration stages video"
                  : "Pause filtration stages video"
              }
              className="absolute right-[10px] bottom-[10px] inline-flex size-[32px] cursor-pointer items-center justify-center rounded-full bg-[#061c33]/65 text-white backdrop-blur-sm transition-colors hover:bg-[#061c33]/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 md:right-[14px] md:bottom-[14px] md:size-[36px]"
            >
              {isPaused ? (
                <Play
                  aria-hidden="true"
                  className="ml-[1px] size-[14px] md:size-[16px]"
                />
              ) : (
                <Pause
                  aria-hidden="true"
                  className="size-[14px] md:size-[16px]"
                />
              )}
            </button>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
