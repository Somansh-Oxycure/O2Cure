"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type PanInfo,
} from "framer-motion";
import {
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Quote,
  Star,
} from "lucide-react";
import { useState } from "react";

import {
  PREMIUM_EASE,
  SectionReveal,
} from "@/components/maxcure/MaxCureMotion";
import { formatBrandText } from "@/lib/brand";
import { cn } from "@/lib/utils";

interface MaxCureTestimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  client: string;
  initials: string;
  variant: "MAXCure Loop" | "MAXCure Fresh" | "MAXCure 365";
  rating: 4 | 5;
  context: string;
}

const MAXCURE_TESTIMONIALS: readonly MaxCureTestimonial[] = [
  {
    id: "dlf-camellias",
    quote:
      "Took a couple of days to fit into the false ceiling, and after that you basically forget it's there. Last November the indoor reading stayed under 35 even on the worst days.",
    author: "Rohan Malhotra",
    role: "Homeowner",
    client: "DLF Camellias, Gurugram",
    initials: "RM",
    variant: "MAXCure Loop",
    rating: 5,
    context: "4 BHK · Installed 2025",
  },
  {
    id: "shiv-nadar-school",
    quote:
      "We used to crack windows open between periods because classrooms got stuffy, which defeated the point in winter. Since putting these in, the rooms don't get heavy by 2 pm anymore.",
    author: "Meenakshi Iyer",
    role: "Facilities",
    client: "Shiv Nadar School",
    initials: "MI",
    variant: "MAXCure Fresh",
    rating: 5,
    context: "Classrooms · NCR",
  },
  {
    id: "taj-hotels",
    quote:
      "Main reason we went with this was aesthetics—we couldn't have floor units sitting around the lounge. It's quiet, runs in the background, and their team shows up on time for filter changes.",
    author: "Vikramaditya Sen",
    role: "Engineering",
    client: "Taj Hotels",
    initials: "VS",
    variant: "MAXCure 365",
    rating: 5,
    context: "Lounge & Banquet",
  },
  {
    id: "fortis-healthcare",
    quote:
      "Our audit team is strict about paperwork, and O₂Cure actually had the lab reports ready instead of just making claims. Performance in the waiting area has been steady so far.",
    author: "Dr. Nikhil Deshmukh",
    role: "Operations",
    client: "Fortis Healthcare",
    initials: "ND",
    variant: "MAXCure Loop",
    rating: 4,
    context: "OPD Waiting Area",
  },
  {
    id: "wework-india",
    quote:
      "Honestly I was skeptical we'd notice much of a difference, but the conference rooms don't feel suffocating after back-to-back meetings now. Install happened over a weekend without holding up the floor.",
    author: "Aditi Kulkarni",
    role: "Workplace Ops",
    client: "WeWork India",
    initials: "AK",
    variant: "MAXCure Fresh",
    rating: 5,
    context: "Conference Floor",
  },
];

const CLIENT_CHIPS: readonly { id: string; label: string }[] = [
  { id: "dlf-camellias", label: "DLF Camellias" },
  { id: "shiv-nadar-school", label: "Shiv Nadar School" },
  { id: "taj-hotels", label: "Taj Hotels" },
  { id: "fortis-healthcare", label: "Fortis Healthcare" },
  { id: "wework-india", label: "WeWork India" },
];

const SWIPE_THRESHOLD = 40;

/**
 * Section 11: Swipeable MAXCure client testimonials deck replacing the static
 * 5-star rating strip while keeping the 5-star proof badge in the header.
 */
export function MaxCureTestimonials() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const total = MAXCURE_TESTIMONIALS.length;
  const activeItem = MAXCURE_TESTIMONIALS[activeIndex];

  const goToIndex = (nextIndex: number) => {
    if (nextIndex === activeIndex) return;
    setDirection(nextIndex > activeIndex ? 1 : -1);
    setActiveIndex((nextIndex + total) % total);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (info.offset.x <= -SWIPE_THRESHOLD) {
      handleNext();
    } else if (info.offset.x >= SWIPE_THRESHOLD) {
      handlePrev();
    }
  };

  return (
    <section
      id="maxcure-testimonials"
      aria-label="Customer testimonials"
      className="relative w-full overflow-hidden bg-white px-[20px] py-[56px] md:px-6 md:py-16 lg:py-20"
    >
      {/* Subtle icy-blue radial ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(80% 70% at 50% 50%, rgba(188,228,255,0.28) 0%, rgba(255,255,255,0) 75%)",
        }}
      />

      <div className="relative z-10 md:mx-auto md:max-w-[1040px] lg:max-w-[1080px]">
        <SectionReveal className="flex flex-col items-center text-center">
          {/* Compact 5-star proof pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d6e9f7] bg-[#f1f8fe] px-3.5 py-1.5 md:px-3.5 md:py-1.5">
            <span
              role="img"
              aria-label="5 out of 5 stars"
              className="flex items-center gap-0.5"
            >
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  aria-hidden="true"
                  className="size-3.5 fill-[#0985d2] text-[#0985d2] md:size-3.5"
                />
              ))}
            </span>
            <span className="text-[11.5px] font-semibold tracking-[0.02em] text-[#153954] md:text-[12px]">
              4.8/5 · Verified Clients
            </span>
          </div>

          <h2 className="mt-4 text-[30px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#153954] md:mt-4 md:text-[32px] md:leading-[1.15] lg:text-[38px]">
            Heard inside{" "}
            <span className="bg-gradient-to-r from-[#1f5c8a] to-[#0879bd] bg-clip-text text-transparent">
              real spaces.
            </span>
          </h2>

          <p className="mt-2.5 max-w-[330px] text-[14px] font-normal leading-[1.55] text-[#52748c] md:mt-2.5 md:max-w-[480px] md:text-[15px]">
            Brief notes from homes, schools, clinics, and offices running
            MAXCure.
          </p>
        </SectionReveal>

        {/* Swipeable Frosted Card Deck + Desktop Interactive Client Rail */}
        <SectionReveal delay={0.08} className="mt-7 md:mt-9">
          <div className="md:grid md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-start md:gap-6 lg:grid-cols-[minmax(0,7.5fr)_minmax(0,4.5fr)] lg:gap-8">
            <div>
              <div className="overflow-hidden">
                <AnimatePresence mode="wait" initial={false} custom={direction}>
                  <motion.article
                    key={activeItem.id}
                    custom={direction}
                    drag={prefersReducedMotion ? false : "x"}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.18}
                    onDragEnd={handleDragEnd}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, x: direction * 28 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, x: direction * -28 }
                    }
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.34,
                      ease: PREMIUM_EASE,
                    }}
                    className="cursor-grab rounded-[24px] border border-[#d6e9f7] bg-white/95 p-6 shadow-[0_18px_42px_-18px_rgba(37,118,186,0.22)] active:cursor-grabbing md:flex md:min-h-[280px] md:flex-col md:justify-between md:rounded-[24px] md:p-7 lg:p-8"
                  >
                    <div>
                      {/* Top bar: per-review stars + MAXCure variant pill */}
                      <div className="flex items-center justify-between gap-2">
                        <div
                          role="img"
                          aria-label={`${activeItem.rating} out of 5 stars`}
                          className="flex items-center gap-1"
                        >
                          {Array.from({ length: 5 }).map((_, idx) => {
                            const filled = idx < activeItem.rating;
                            return (
                              <Star
                                key={idx}
                                aria-hidden="true"
                                className={cn(
                                  "size-4",
                                  filled
                                    ? "fill-[#0985d2] text-[#0985d2]"
                                    : "fill-transparent text-[#bddaf0]",
                                )}
                              />
                            );
                          })}
                        </div>
                        <span className="rounded-full bg-[#e8f4fd] px-3 py-1 text-[11px] font-semibold tracking-[0.02em] text-[#0879bd] md:px-3 md:py-1 md:text-[11.5px]">
                          {activeItem.variant}
                        </span>
                      </div>

                      {/* Quote body */}
                      <div className="mt-4">
                        <Quote
                          aria-hidden="true"
                          className="mb-2 size-5 text-[#0985d2]/45 md:mb-2.5 md:size-6"
                        />
                        <p className="text-[15.5px] font-medium leading-[1.6] text-[#153954] md:text-[16.5px] md:leading-[1.6] lg:text-[18px]">
                          &ldquo;{formatBrandText(activeItem.quote)}&rdquo;
                        </p>
                      </div>

                      {/* Subtle context tag */}
                      <div className="mt-4">
                        <span className="inline-flex items-center rounded-full bg-[#f1f6fa] px-3 py-1 text-[11.5px] font-medium text-[#52748c] md:px-3 md:py-1 md:text-[12px]">
                          {activeItem.context}
                        </span>
                      </div>
                    </div>

                    {/* Author footer */}
                    <div className="mt-5 flex items-center gap-3 border-t border-[#e5f0f8] pt-4 md:mt-5 md:pt-4">
                      <div
                        aria-hidden="true"
                        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#dff1ff] to-[#c4e5ff] text-[13px] font-bold text-[#153954] md:size-11 md:text-[13.5px]"
                      >
                        {activeItem.initials}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="truncate text-[14px] font-bold text-[#153954] md:text-[14.5px]">
                            {activeItem.author}
                          </p>
                          <BadgeCheck
                            aria-hidden="true"
                            className="size-4 shrink-0 text-[#0879bd]"
                          />
                        </div>
                        <p className="truncate text-[12.5px] text-[#52748c] md:text-[13px]">
                          {activeItem.role} · {activeItem.client}
                        </p>
                      </div>
                    </div>
                  </motion.article>
                </AnimatePresence>
              </div>

              {/* Controls row: dots + prev/next buttons */}
              <div className="mt-4 flex items-center justify-between md:mt-4">
                <div
                  className="flex items-center gap-1.5"
                  role="tablist"
                  aria-label="Testimonial slides"
                >
                  {MAXCURE_TESTIMONIALS.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`View review from ${item.client}`}
                        onClick={() => goToIndex(idx)}
                        className={cn(
                          "h-2 cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0985d2]/40",
                          isActive
                            ? "w-6 bg-[#0879bd]"
                            : "w-2 bg-[#cfe3f0] hover:bg-[#9ec9e6]",
                        )}
                      />
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous review"
                    onClick={handlePrev}
                    className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#d6e9f7] bg-white text-[#153954] shadow-xs transition-colors hover:border-[#0985d2]/45 hover:bg-[#f1f8fe] hover:text-[#0879bd] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0985d2]/40"
                  >
                    <ChevronLeft className="size-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next review"
                    onClick={handleNext}
                    className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#d6e9f7] bg-white text-[#153954] shadow-xs transition-colors hover:border-[#0985d2]/45 hover:bg-[#f1f8fe] hover:text-[#0879bd] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0985d2]/40"
                  >
                    <ChevronRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Desktop interactive client selector rail */}
            <div
              aria-label="Select client review"
              className="hidden md:flex md:flex-col md:gap-2.5"
            >
              {MAXCURE_TESTIMONIALS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={`rail-${item.id}`}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => goToIndex(idx)}
                    className={cn(
                      "flex w-full cursor-pointer items-center justify-between gap-3 rounded-[16px] border px-3.5 py-2.5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0985d2]/40",
                      isActive
                        ? "border-[#0879bd]/40 bg-[#f1f8fe] shadow-[0_10px_28px_-14px_rgba(8,121,189,0.28)] ring-1 ring-[#0879bd]/25"
                        : "border-[#d6e9f7]/80 bg-white/85 hover:border-[#9ec9e6] hover:bg-white",
                    )}
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[13.5px] font-bold text-[#153954]">
                        {item.client}
                      </p>
                      <p className="truncate text-[11.5px] text-[#52748c]">
                        {item.author} · {item.role}
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <span className="rounded-full bg-[#e8f4fd] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#0879bd]">
                        {item.variant}
                      </span>
                      <span className="flex items-center gap-0.5 text-[11px] font-semibold text-[#153954]">
                        <Star
                          aria-hidden="true"
                          className="size-3 fill-[#0985d2] text-[#0985d2]"
                        />
                        {item.rating}.0
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile client quick-switch pills */}
          <div
            aria-label="Jump to client review"
            className="mt-4 flex flex-wrap justify-center gap-1.5 md:hidden"
          >
            {CLIENT_CHIPS.map((chip, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => goToIndex(idx)}
                  className={cn(
                    "cursor-pointer rounded-full border px-3 py-1.5 text-[11.5px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0985d2]/40",
                    isActive
                      ? "border-[#153954] bg-[#153954] text-white shadow-xs"
                      : "border-[#d6e9f7] bg-[#f7fbff] text-[#45667d] hover:border-[#9ec9e6] hover:bg-white hover:text-[#153954]",
                  )}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
