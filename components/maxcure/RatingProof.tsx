"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Star } from "lucide-react";

import {
  PREMIUM_EASE,
  SectionReveal,
} from "@/components/maxcure/MaxCureMotion";

/**
 * Section 11: Five-star customer rating proof block with sequential star illumination.
 */
export function RatingProof() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Customer rating"
      className="flex w-full flex-col items-center gap-[18px] bg-white px-[22px] py-[52px] text-center"
    >
      <div
        role="img"
        aria-label="5 out of 5 stars"
        className="flex items-center justify-center gap-[6px]"
      >
        {Array.from({ length: 5 }).map((_, index) => (
          <motion.div
            key={index}
            initial={
              prefersReducedMotion ? false : { opacity: 0, scale: 0.8 }
            }
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2, margin: "0px 0px -50px 0px" }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.36,
              delay: prefersReducedMotion ? 0 : index * 0.08,
              ease: PREMIUM_EASE,
            }}
          >
            <Star
              aria-hidden="true"
              className="size-[26px] fill-[#0985d2]/15 stroke-[1.75] text-[#0985d2] drop-shadow-[0_2px_6px_rgba(9,133,210,0.28)]"
            />
          </motion.div>
        ))}
      </div>

      <SectionReveal delay={0.35}>
        <h2 className="text-[30px] font-bold leading-[1.14] tracking-[-0.03em] text-[#153954] md:text-[34px] lg:text-[40px]">
          Rated 5 Stars
        </h2>
      </SectionReveal>
    </section>
  );
}
