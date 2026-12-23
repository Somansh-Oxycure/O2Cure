"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { useLenis } from "lenis/react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import type React from "react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Technology", href: "#technology" },
  { label: "Installation", href: "#installation" },
  { label: "Filtration", href: "#filtration" },
  { label: "FAQs", href: "#faqs" },
] as const;

/**
 * Sticky floating glass navigation bar with live scroll progress hairline
 * and responsive mobile menu dropdown.
 */
export function MaxCureHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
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

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    const handlePointerDownOutside = (e: MouseEvent | TouchEvent) => {
      if (
        headerRef.current &&
        e.target instanceof Node &&
        !headerRef.current.contains(e.target)
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDownOutside);
    document.addEventListener("touchstart", handlePointerDownOutside);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDownOutside);
      document.removeEventListener("touchstart", handlePointerDownOutside);
    };
  }, [isMenuOpen]);

  const handleScrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsMenuOpen(false);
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
    setIsMenuOpen(false);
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
    <header
      ref={headerRef}
      className="sticky top-0 z-40 w-full bg-[#eef8ff]/95 px-[12px] py-[10px] backdrop-blur-sm md:px-6 md:py-2"
    >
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

        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#configure-maxcure"
            onClick={(e) => handleScrollToHash(e, "#configure-maxcure")}
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#087fc7] px-[14px] py-[9px] text-[12px] font-medium leading-[1.65] text-white whitespace-nowrap transition-colors hover:bg-[#076fb0] active:scale-[0.98] sm:px-[18px] sm:py-[10px] md:px-[18px] md:py-[8px] md:text-[12.5px]"
          >
            <span className="sm:hidden">Free consultation</span>
            <span className="hidden sm:inline">Book a free consultation</span>
          </a>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="maxcure-mobile-nav"
            aria-label={
              isMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#d6e9f7] bg-[#f4faff] text-[#153954] transition-colors hover:border-[#087fc7]/40 hover:bg-[#e8f5ff] hover:text-[#087fc7] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0985d2]/40 md:hidden"
          >
            {isMenuOpen ? (
              <X className="size-4" aria-hidden="true" />
            ) : (
              <Menu className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>

        <motion.span
          aria-hidden="true"
          style={{ scaleX: prefersReducedMotion ? 0 : scaleX }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-[#0985d2] via-[#2ea3dc] to-[#4aa78e]"
        />
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="maxcure-mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-2 overflow-hidden rounded-[17px] border border-[#ffffffe6] bg-white/95 shadow-[0px_18px_42px_-12px_rgba(57,136,181,0.22)] backdrop-blur-[14px] md:hidden"
          >
            <div className="flex flex-col p-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={`mobile-${link.href}`}
                  href={link.href}
                  onClick={(e) => handleScrollToHash(e, link.href)}
                  className="flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-[14.5px] font-medium text-[#153954] transition-colors hover:bg-[#eef7ff] hover:text-[#087fc7] active:bg-[#e3f2ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0985d2]/40"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
