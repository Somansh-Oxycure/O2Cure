"use client";

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { useLenis } from "lenis/react";
import Image from "next/image";
import type React from "react";
import { useState } from "react";

import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Technology", href: "#technology" },
  { label: "Installation", href: "#installation" },
  { label: "Filtration", href: "#filtration" },
  { label: "FAQs", href: "#faqs" },
] as const;

/**
 * Sticky floating glass navigation bar with live scroll progress hairline.
 */
export function MaxCureHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const lenis = useLenis();
  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 24);
  });

  const handleScrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (lenis) {
      lenis.scrollTo(0, { immediate: Boolean(prefersReducedMotion) });
    } else {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  };

  const handleScrollToHash = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    const id = href.replace(/^#/, "");
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, {
          offset: -84,
          immediate: Boolean(prefersReducedMotion),
        });
      } else {
        target.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      }
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#eef8ff]/95 px-[12px] py-[10px] backdrop-blur-sm md:px-6 md:py-2">
      <nav
        aria-label="MAXCure navigation"
        className={cn(
          "relative flex w-full items-center justify-between overflow-hidden rounded-[17px] border border-[#ffffffe6] px-[14px] py-[11px] backdrop-blur-[11px] transition-all duration-300 md:mx-auto md:max-w-[1040px] md:px-5 md:py-1.5 lg:max-w-[1080px]",
          isScrolled
            ? "bg-white/95 shadow-[0px_14px_38px_0px_rgba(57,136,181,0.16)]"
            : "bg-white/90 shadow-[0px_12px_36px_0px_rgba(57,136,181,0.10)]",
        )}
      >
        <a
          href="#maxcure-main"
          onClick={handleScrollToTop}
          aria-label="O2Cure MAXCure top"
          className="flex shrink-0 items-center"
        >
          <Image
            src="/O2cure-final-logo.png"
            alt="O2Cure"
            width={160}
            height={145}
            priority
            className="h-11 w-auto object-contain md:h-12 lg:h-14"
          />
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleScrollToHash(e, link.href)}
              className="rounded-sm text-[13px] font-medium leading-[1.5] text-[#153954] transition-colors hover:text-[#087fc7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0985d2]/40"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#configure-maxcure"
          onClick={(e) => handleScrollToHash(e, "#configure-maxcure")}
          className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#087fc7] px-[18px] py-[11px] text-[12px] font-medium leading-[1.65] text-white whitespace-nowrap transition-colors hover:bg-[#076fb0] active:scale-[0.98] md:px-[18px] md:py-[8px] md:text-[12.5px]"
        >
          <span className="sm:hidden">Free consultation ↗</span>
          <span className="hidden sm:inline">Book a free consultation ↗</span>
        </a>

        <motion.span
          aria-hidden="true"
          style={{ scaleX: prefersReducedMotion ? 0 : scaleX }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-[#0985d2] via-[#2ea3dc] to-[#4aa78e]"
        />
      </nav>
    </header>
  );
}
