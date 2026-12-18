"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import {
  MAXCURE_FAQ_ITEMS,
  MAXCURE_FAQ_TABS,
  type MaxCureFaqGroup,
} from "@/components/maxcure/faqData";
import { PREMIUM_EASE, SectionReveal } from "@/components/maxcure/MaxCureMotion";
import { formatBrandText } from "@/lib/brand";
import { cn } from "@/lib/utils";

/**
 * Section 12: Interactive single-open FAQ accordion for MAXCure, combining
 * MAXCure-specific answers with curated science & safety FAQs from o2cure.in/faq.
 */
export function FaqAccordion() {
  const [activeTab, setActiveTab] = useState<"all" | MaxCureFaqGroup>("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const visibleItems = useMemo(() => {
    if (activeTab === "all") return MAXCURE_FAQ_ITEMS;
    return MAXCURE_FAQ_ITEMS.filter((item) => item.group === activeTab);
  }, [activeTab]);

  const handleTabChange = (tabId: "all" | MaxCureFaqGroup) => {
    setActiveTab(tabId);
    setOpenId(null);
  };

  return (
    <section
      id="faqs"
      aria-label="Frequently asked questions"
      className="w-full scroll-mt-[84px] px-[22px] py-[60px] md:px-6 md:py-16 lg:py-20"
      style={{
        backgroundImage:
          "linear-gradient(122.5deg, #f7fbff 0%, #eaf6ff 71.43%)",
      }}
    >
      <div className="w-full md:mx-auto md:max-w-[1040px] lg:max-w-[1080px]">
        <SectionReveal className="text-center">
          <p className="text-[10px] font-semibold uppercase leading-[1.65] tracking-[0.06em] text-[#0879bd] md:text-[11px] md:tracking-[0.14em]">
            FREQUENTLY ASKED QUESTIONS
          </p>
          <h2 className="mt-[10px] text-[32px] font-semibold leading-[1.13] tracking-[-0.02em] text-[#153954] md:mt-[10px] md:text-[32px] md:leading-[1.15] lg:text-[38px]">
            Good to know.
          </h2>
          <p className="mx-auto mt-[10px] max-w-[320px] text-[14px] font-normal leading-[1.55] text-[#52748c] md:mt-[10px] md:max-w-[480px] md:text-[15px]">
            Answers on MAXCure, TriCure™ science, and certified safety.
          </p>
        </SectionReveal>

        <SectionReveal
          delay={0.06}
          className="mt-[22px] md:mx-auto md:mt-[24px] md:flex md:max-w-[760px] md:justify-center"
        >
          <div
            role="tablist"
            aria-label="Filter FAQ topics"
            className="no-scrollbar flex gap-1.5 overflow-x-auto rounded-full border border-white/90 bg-white/70 p-1.5 shadow-[0_8px_24px_-12px_rgba(57,136,181,0.18)] backdrop-blur-md md:inline-flex md:gap-2 md:p-1.5"
          >
            {MAXCURE_FAQ_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`maxcure-faq-tab-${tab.id}`}
                  aria-selected={isActive}
                  aria-controls="maxcure-faq-panel"
                  onClick={() => handleTabChange(tab.id)}
                  className={cn(
                    "shrink-0 cursor-pointer rounded-full px-3.5 py-2 text-[12px] font-semibold whitespace-nowrap transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0985d2]/40 md:px-3.5 md:py-2 md:text-[12.5px]",
                    isActive
                      ? "bg-[#153954] text-white shadow-sm"
                      : "text-[#45667d] hover:bg-white/80 hover:text-[#153954]",
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </SectionReveal>

        <SectionReveal
          delay={0.1}
          className="mt-[20px] md:mx-auto md:mt-[22px] md:max-w-[760px]"
        >
          <div
            id="maxcure-faq-panel"
            role="tabpanel"
            aria-labelledby={`maxcure-faq-tab-${activeTab}`}
            className="flex flex-col"
          >
            {visibleItems.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `maxcure-faq-panel-${item.id}`;
              const buttonId = `maxcure-faq-btn-${item.id}`;
              const isScienceOrSafety =
                item.group === "science" ||
                item.badge?.toLowerCase().includes("zero ozone");

              return (
                <div
                  key={item.id}
                  className="border-b border-[#cfe3f0] first:border-t"
                >
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-[14px] py-[18px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0985d2]/40 md:gap-5 md:py-[16px]"
                  >
                    <span className="text-[15px] font-semibold leading-[1.5] text-[#153954] md:text-[15px] lg:text-[15.5px]">
                      {formatBrandText(item.question)}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex size-[28px] shrink-0 items-center justify-center rounded-full border border-[#c6dfef] bg-white/80 text-[18px] font-normal leading-none text-[#0985d2] transition-transform duration-300 md:size-[28px] md:text-[18px]",
                        isOpen && "rotate-45 border-[#0985d2]/40 bg-white",
                      )}
                    >
                      +
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.45,
                          ease: PREMIUM_EASE,
                        }}
                        className="overflow-hidden"
                      >
                        <div className="pb-[18px] pr-[12px]">
                          {item.badge && (
                            <span
                              className={cn(
                                "mb-2 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.04em]",
                                isScienceOrSafety
                                  ? "bg-[#EAF5E4] text-brand-green"
                                  : "bg-[#e6f3fc] text-[#0879bd]",
                              )}
                            >
                              {item.badge}
                            </span>
                          )}
                          <p className="text-[14px] font-normal leading-[1.7] text-[#45667d] md:text-[14px] md:leading-[1.7] lg:text-[14.5px]">
                            {formatBrandText(item.answer)}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </SectionReveal>

        <SectionReveal
          delay={0.14}
          className="mt-[24px] flex justify-center md:mt-[28px]"
        >
          <Link
            href="/faq"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#c4dff0] bg-white/85 px-5 py-2.5 text-[13px] font-semibold text-[#153954] shadow-xs transition-colors hover:border-[#0985d2]/40 hover:bg-white hover:text-[#0879bd] md:px-5 md:py-2.5 md:text-[13.5px]"
          >
            <span>Explore all questions in our FAQ Hub</span>
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </SectionReveal>
      </div>
    </section>
  );
}
