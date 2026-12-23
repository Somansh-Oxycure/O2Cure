"use client";

import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";

import { SectionReveal } from "@/components/maxcure/MaxCureMotion";
import { formatBrandText } from "@/lib/brand";

interface MaxCureTestimonial {
  id: string;
  quote: string;
  author: string;
  designation: string;
}

const MAXCURE_TESTIMONIALS: readonly MaxCureTestimonial[] = [
  {
    id: "dlf-camellias",
    quote:
      "Took a couple of days to fit into the false ceiling, and after that you basically forget it's there. Even during peak smog season the indoor reading stayed under 35 on the worst days.",
    author: "Rohan Malhotra",
    designation: "Homeowner · DLF Camellias, Gurugram",
  },
  {
    id: "shiv-nadar-school",
    quote:
      "We used to crack windows open between periods because classrooms got stuffy, which defeated the point in winter. Since putting these in, the rooms don't get heavy by 2 pm anymore.",
    author: "Meenakshi Iyer",
    designation: "Facilities · Shiv Nadar School",
  },
  {
    id: "taj-hotels",
    quote:
      "Main reason we went with this was aesthetics—we couldn't have floor units sitting around the lounge. It's quiet, runs in the background, and their team shows up on time for filter changes.",
    author: "Vikramaditya Sen",
    designation: "Engineering · Taj Hotels",
  },
  {
    id: "fortis-healthcare",
    quote:
      "Our audit team is strict about paperwork, and O₂Cure actually had the lab reports ready instead of just making claims. Performance in the waiting area has been steady so far.",
    author: "Dr. Nikhil Deshmukh",
    designation: "Operations · Fortis Healthcare",
  },
  {
    id: "wework-india",
    quote:
      "Honestly I was skeptical we'd notice much of a difference, but the conference rooms don't feel suffocating after back-to-back meetings now. Install happened over a weekend without holding up the floor.",
    author: "Aditi Kulkarni",
    designation: "Workplace Ops · WeWork India",
  },
  {
    id: "panchshila-residence",
    quote:
      "My daughter used to wake up congested every time stubble burning started. We got it fitted during renovation and didn't expect miracles, honestly, but through winter she barely needed her inhaler indoors.",
    author: "Sandeep Verma",
    designation: "Homeowner · Panchshila Park, Delhi",
  },
  {
    id: "nair-studio",
    quote:
      "Most clients push back when they hear ducted purifier because they worry about ceiling height. On our own studio it took barely a foot above the soffit, and it handles humid Bengaluru afternoons well too.",
    author: "Priya Nair",
    designation: "Principal Architect · Nair & Co., Bengaluru",
  },
  {
    id: "joshi-dental",
    quote:
      "That typical clinic smell is mostly gone now, which patients actually comment on. Only small gripe is the first scheduling call took an extra day to lock in, though the technician who came was thorough.",
    author: "Dr. Harshvardhan Joshi",
    designation: "Founder · Joshi Dental Clinic, Pune",
  },
  {
    id: "vasant-vihar-home",
    quote:
      "We had three portable purifiers running before this and I was tired of tripping over cords and listening to the fans at night. You genuinely can't hear this one over the AC.",
    author: "Kavita Bansal",
    designation: "Homeowner · Vasant Vihar, Delhi",
  },
  {
    id: "northstar-tech",
    quote:
      "Post-lunch drowsiness was a running joke on our floor until we realised CO₂ was spiking past 1,500 by 3 pm. Bringing filtered outside air in fixed that in the first week itself.",
    author: "Tanmay Chatterjee",
    designation: "Admin Head · Northstar Tech, Noida",
  },
];

const AUTO_SCROLL_SPEED_PX_PER_SEC = 38;
const STEP_DISTANCE_PX = 380;
const STEP_DURATION_MS = 360;
const LOOP_COPIES = [0, 1, 2] as const;

function ReviewCard({ item }: { item: MaxCureTestimonial }) {
  return (
    <article className="flex w-[300px] shrink-0 flex-col justify-between rounded-[20px] border border-[#dcecf8] bg-white p-6 shadow-[0_12px_30px_-16px_rgba(37,118,186,0.18)] transition-colors duration-200 hover:border-[#a8d4f2] sm:w-[340px] md:w-[370px] md:p-7">
      <div>
        <Quote aria-hidden="true" className="mb-3 size-5 text-[#1f7cc5]/45" />
        <p className="text-[14.5px] font-normal leading-[1.65] text-[#153954] md:text-[15px]">
          &ldquo;{formatBrandText(item.quote, { inheritColor: true })}&rdquo;
        </p>
      </div>

      <div className="mt-5 border-t border-[#ebf4fb] pt-4">
        <p className="text-[14px] font-bold text-[#153954] md:text-[14.5px]">
          {item.author}
        </p>
        <p className="mt-0.5 text-[12.5px] text-[#52748c]">
          {item.designation}
        </p>
      </div>
    </article>
  );
}

/**
 * Section 11: Interactive, infinite-loop review cards displaying each client's
 * quote, name, and designation. Supports mouse drag, touch swipe, horizontal
 * trackpad scroll, Prev/Next buttons, and gentle auto-rotation.
 */
export function MaxCureTestimonials() {
  const prefersReducedMotion = useReducedMotion();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isFocusWithinRef = useRef(false);
  const isTouchingRef = useRef(false);
  const isDraggingRef = useRef(false);
  const isSteppingRef = useRef(false);
  const stepRafRef = useRef<number | null>(null);
  const dragStateRef = useRef({
    pointerId: -1,
    startX: 0,
    startScrollLeft: 0,
  });
  const [isDragging, setIsDragging] = useState(false);

  const normalizeLoop = useCallback((el: HTMLDivElement): number => {
    const unitWidth = el.scrollWidth / 3;
    if (unitWidth <= 0) return 0;

    let delta = 0;
    if (el.scrollLeft < unitWidth * 0.5) {
      delta = unitWidth;
    } else if (el.scrollLeft >= unitWidth * 1.5) {
      delta = -unitWidth;
    }

    if (delta !== 0) {
      el.scrollLeft += delta;
      posRef.current += delta;
    }

    return delta;
  }, []);

  const cancelStep = useCallback(() => {
    if (stepRafRef.current !== null) {
      window.cancelAnimationFrame(stepRafRef.current);
      stepRafRef.current = null;
    }
    isSteppingRef.current = false;
  }, []);

  const syncPositionFromDom = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    normalizeLoop(el);
    posRef.current = el.scrollLeft;
  }, [normalizeLoop]);

  // Center the track on the middle copy so users can slide left or right immediately
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const initialize = () => {
      const unitWidth = el.scrollWidth / 3;
      if (unitWidth > 0) {
        el.scrollLeft = unitWidth;
        posRef.current = unitWidth;
      }
    };

    initialize();

    const handleResize = () => {
      const unitWidth = el.scrollWidth / 3;
      if (unitWidth <= 0) return;
      if (el.scrollLeft < unitWidth * 0.5 || el.scrollLeft >= unitWidth * 1.5) {
        normalizeLoop(el);
      }
      posRef.current = el.scrollLeft;
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelStep();
    };
  }, [normalizeLoop, cancelStep]);

  // Gentle requestAnimationFrame auto-rotation
  useEffect(() => {
    if (prefersReducedMotion) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(now - lastTime, 64) / 1000;
      lastTime = now;

      const el = scrollerRef.current;
      if (
        el &&
        !isHoveredRef.current &&
        !isFocusWithinRef.current &&
        !isTouchingRef.current &&
        !isDraggingRef.current &&
        !isSteppingRef.current
      ) {
        const unitWidth = el.scrollWidth / 3;
        if (unitWidth > 0) {
          let nextPos = posRef.current + AUTO_SCROLL_SPEED_PX_PER_SEC * dt;
          if (nextPos >= unitWidth * 1.5) {
            nextPos -= unitWidth;
          } else if (nextPos < unitWidth * 0.5) {
            nextPos += unitWidth;
          }
          posRef.current = nextPos;
          el.scrollLeft = nextPos;
        }
      } else if (el && !isSteppingRef.current) {
        posRef.current = el.scrollLeft;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [prefersReducedMotion]);

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const delta = normalizeLoop(el);
    if (delta !== 0 && isDraggingRef.current) {
      dragStateRef.current.startScrollLeft += delta;
    }
    if (
      isHoveredRef.current ||
      isFocusWithinRef.current ||
      isTouchingRef.current ||
      isDraggingRef.current
    ) {
      posRef.current = el.scrollLeft;
    }
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = scrollerRef.current;
    if (!el) return;

    cancelStep();
    isDraggingRef.current = true;
    setIsDragging(true);
    dragStateRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
    };
    posRef.current = el.scrollLeft;
    el.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (
      !isDraggingRef.current ||
      e.pointerId !== dragStateRef.current.pointerId
    ) {
      return;
    }
    const el = scrollerRef.current;
    if (!el) return;

    const dx = e.clientX - dragStateRef.current.startX;
    el.scrollLeft = dragStateRef.current.startScrollLeft - dx;
    const delta = normalizeLoop(el);
    if (delta !== 0) {
      dragStateRef.current.startScrollLeft += delta;
    }
    posRef.current = el.scrollLeft;
  };

  const endPointerDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (
      !isDraggingRef.current ||
      e.pointerId !== dragStateRef.current.pointerId
    ) {
      return;
    }
    const el = scrollerRef.current;
    if (el && el.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }
    isDraggingRef.current = false;
    setIsDragging(false);
    syncPositionFromDom();
  };

  const stepBy = useCallback(
    (direction: -1 | 1) => {
      const el = scrollerRef.current;
      if (!el) return;

      cancelStep();
      const unitWidth = el.scrollWidth / 3;
      if (unitWidth <= 0) return;

      normalizeLoop(el);
      const startPos = el.scrollLeft;
      const distance = direction * STEP_DISTANCE_PX;

      if (prefersReducedMotion) {
        el.scrollLeft = startPos + distance;
        normalizeLoop(el);
        posRef.current = el.scrollLeft;
        return;
      }

      isSteppingRef.current = true;
      const startTime = performance.now();

      const animateStep = (now: number) => {
        const progress = Math.min((now - startTime) / STEP_DURATION_MS, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const currentUnit = el.scrollWidth / 3;
        let next = startPos + distance * eased;

        if (currentUnit > 0) {
          while (next < currentUnit * 0.5) next += currentUnit;
          while (next >= currentUnit * 1.5) next -= currentUnit;
        }

        el.scrollLeft = next;
        posRef.current = next;

        if (progress < 1) {
          stepRafRef.current = window.requestAnimationFrame(animateStep);
        } else {
          stepRafRef.current = null;
          isSteppingRef.current = false;
        }
      };

      stepRafRef.current = window.requestAnimationFrame(animateStep);
    },
    [cancelStep, normalizeLoop, prefersReducedMotion],
  );

  return (
    <section
      id="maxcure-testimonials"
      aria-label="Customer testimonials"
      className="relative w-full overflow-hidden bg-white py-[56px] md:py-16 lg:py-20"
    >
      <div className="relative z-10 px-[20px] md:mx-auto md:max-w-[1040px] md:px-6 lg:max-w-[1080px]">
        <SectionReveal className="flex flex-col items-center text-center">
          <h2 className="text-[30px] font-bold leading-[1.14] tracking-[-0.03em] text-[#153954] md:text-[34px] lg:text-[40px]">
            Heard inside{" "}
            <span className="inline-block bg-[#d6f5ff] px-[8px] py-[1px] text-[#153954]">
              real spaces
            </span>
          </h2>
        </SectionReveal>
      </div>

      <SectionReveal delay={0.08} className="mt-8 md:mt-10">
        <div
          className="relative w-full"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
          }}
        >
          <div
            ref={scrollerRef}
            onScroll={handleScroll}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endPointerDrag}
            onPointerCancel={endPointerDrag}
            onMouseEnter={() => {
              isHoveredRef.current = true;
            }}
            onMouseLeave={() => {
              isHoveredRef.current = false;
              syncPositionFromDom();
            }}
            onFocus={() => {
              isFocusWithinRef.current = true;
            }}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) {
                isFocusWithinRef.current = false;
                syncPositionFromDom();
              }
            }}
            onTouchStart={() => {
              cancelStep();
              isTouchingRef.current = true;
            }}
            onTouchEnd={() => {
              isTouchingRef.current = false;
              syncPositionFromDom();
            }}
            onTouchCancel={() => {
              isTouchingRef.current = false;
              syncPositionFromDom();
            }}
            className={`no-scrollbar flex w-full overflow-x-auto py-2 select-none ${
              isDragging ? "cursor-grabbing" : "cursor-grab"
            }`}
          >
            {LOOP_COPIES.map((copy) => (
              <div
                key={copy}
                aria-hidden={copy !== 1 ? true : undefined}
                className="flex shrink-0 items-stretch gap-4 pr-4 md:gap-5 md:pr-5"
              >
                {MAXCURE_TESTIMONIALS.map((item) => (
                  <ReviewCard key={`copy-${copy}-${item.id}`} item={item} />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-center gap-2.5 px-[20px] md:mx-auto md:max-w-[1040px] md:px-6 lg:max-w-[1080px]">
          <button
            type="button"
            aria-label="Previous review"
            onClick={() => stepBy(-1)}
            className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#d6e9f7] bg-white text-[#153954] shadow-xs transition-all hover:border-[#1f7cc5]/50 hover:bg-[#f1f8fe] hover:text-[#1f7cc5] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f7cc5]/40"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next review"
            onClick={() => stepBy(1)}
            className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#d6e9f7] bg-white text-[#153954] shadow-xs transition-all hover:border-[#1f7cc5]/50 hover:bg-[#f1f8fe] hover:text-[#1f7cc5] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f7cc5]/40"
          >
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </SectionReveal>
    </section>
  );
}
