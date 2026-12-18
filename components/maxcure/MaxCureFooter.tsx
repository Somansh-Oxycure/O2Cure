"use client";

import { motion, useReducedMotion } from "framer-motion";

import { SectionReveal } from "@/components/maxcure/MaxCureMotion";
import { formatBrandText } from "@/lib/brand";

/**
 * Section 14: Production footer bar and breathing closing display sign-off.
 */
export function MaxCureFooter() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <footer className="w-full bg-white px-[22px] pt-[28px] pb-[56px] md:bg-[#dfeaed] md:px-6 md:py-14 lg:py-16">
      <SectionReveal
        y={14}
        className="w-full md:mx-auto md:max-w-[1040px] lg:max-w-[1080px]"
      >
        <p className="text-center text-[11px] font-normal leading-[1.65] text-[#52748c] md:text-[12px]">
          {formatBrandText("O2Cure")} · MAXCure family &nbsp;|&nbsp; © 2026{" "}
          {formatBrandText("O2Cure")}
        </p>

        <motion.p
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  opacity: [0.5, 0.8, 0.5],
                  scale: [1, 1.015, 1],
                }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : {
                  duration: 4.8,
                  ease: "easeInOut",
                  repeat: Infinity,
                }
          }
          className="mt-[48px] origin-left text-left text-[48px] font-semibold leading-[1.05] tracking-[-0.05em] text-[#3e879d] opacity-55 md:mt-[36px] md:origin-center md:text-center md:text-[38px] md:tracking-[-0.04em] lg:text-[44px]"
        >
          Take a deep
          <span className="block md:ml-3 md:inline">
            Breath{" "}
            <span
              aria-hidden="true"
              className="text-[44px] md:text-[36px] lg:text-[42px]"
            >
              🩵
            </span>
          </span>
        </motion.p>
      </SectionReveal>
    </footer>
  );
}
