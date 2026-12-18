"use client";

import {
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import Image from "next/image";
import type React from "react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export const PREMIUM_EASE = [0.22, 1, 0.36, 1] as const;

export interface SectionRevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/**
 * Fast, smooth scroll-triggered opacity and settle reveal.
 */
export function SectionReveal({
  children,
  delay = 0,
  y = 16,
  className,
}: SectionRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={
        prefersReducedMotion ? false : { opacity: 0, y, scale: 0.985 }
      }
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12, margin: "0px 0px -60px 0px" }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.38,
        delay: prefersReducedMotion ? 0 : delay,
        ease: PREMIUM_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

export interface CountUpNumberProps {
  target: number;
  duration?: number;
  className?: string;
}

/**
 * Animates a numeric value from 0 to target once comfortably inside the viewport.
 */
export function CountUpNumber({
  target,
  duration = 1.4,
  className,
}: CountUpNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "0px 0px -15% 0px",
  });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion || !isInView) return;

    let controls: ReturnType<typeof animate> | null = null;
    const timeoutId = window.setTimeout(() => {
      controls = animate(0, target, {
        duration,
        ease: PREMIUM_EASE,
        onUpdate: (value) => setDisplay(Math.round(value)),
      });
    }, 120);

    return () => {
      window.clearTimeout(timeoutId);
      controls?.stop();
    };
  }, [isInView, prefersReducedMotion, target, duration]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefersReducedMotion ? target : display}
    </span>
  );
}

export interface RotatingFloralAccentProps {
  direction?: "cw" | "ccw";
  duration?: number;
  className?: string;
}

/**
 * Circularly cropped 3D iridescent blue floral accent that rotates smoothly
 * around its true center without wobbling or clipping adjacent sprite tiles.
 */
export function RotatingFloralAccent({
  direction = "cw",
  duration = 16,
  className,
}: RotatingFloralAccentProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute z-0 overflow-hidden rounded-full select-none",
        className,
      )}
    >
      <motion.div
        className="relative size-full"
        initial={{ rotate: 0 }}
        animate={
          prefersReducedMotion
            ? undefined
            : { rotate: direction === "cw" ? 360 : -360 }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : {
                duration,
                ease: "linear",
                repeat: Infinity,
              }
        }
      >
        <Image
          src="/maxcure/accent-3d-blue-floral.png"
          alt=""
          width={400}
          height={400}
          aria-hidden="true"
          className="pointer-events-none absolute top-[-128.75%] left-[-17.5%] h-[250%] w-[250%] max-w-none"
        />
      </motion.div>
    </div>
  );
}
