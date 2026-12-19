"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

import {
  CountUpNumber,
  PREMIUM_EASE,
  SectionReveal,
} from "@/components/maxcure/MaxCureMotion";

/**
 * Section 5: Included customer support, AQI monitoring, and maintenance metrics
 * paired with a live AQI monitor showcase styled to match the O2Cure palette.
 */
export function AddonsMonitor() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Add-ons included"
      className="relative w-full overflow-x-clip bg-white px-[20px] py-[48px] md:px-6 md:py-[72px] lg:py-[88px]"
    >
      <div className="w-full md:mx-auto md:max-w-[1040px] lg:max-w-[1080px]">
        <SectionReveal>
          <h2 className="text-center text-[30px] font-bold leading-[1.14] tracking-[-0.03em] text-[#153954] md:text-[34px] lg:text-[40px]">
            Add-ons{" "}
            <span className="inline-block bg-[#d6f5ff] px-[8px] py-[1px] text-[#153954]">
              included
            </span>
          </h2>
        </SectionReveal>

        <div className="mt-[36px] md:mt-[52px] md:grid md:grid-cols-[minmax(0,4.3fr)_minmax(0,7.7fr)] md:items-center md:gap-8 lg:mt-[60px] lg:gap-12">
          <SectionReveal delay={0.08}>
            <div className="mx-auto flex max-w-[260px] flex-col gap-[24px] md:mx-0 md:max-w-none md:gap-[32px] md:pl-8 lg:gap-[38px] lg:pl-14">
              <div>
                <p className="text-[28px] font-bold leading-[1.1] tracking-[-0.03em] text-[#235c8a] md:text-[34px] lg:text-[38px]">
                  <CountUpNumber target={24} duration={1.4} />{" "}
                  <span>hours</span>
                </p>
                <p className="mt-[4px] text-[13px] font-semibold leading-[1.3] text-[#235c8a] md:text-[14.5px] lg:text-[15.5px]">
                  Customer Support
                </p>
              </div>

              <div>
                <p className="text-[28px] font-bold leading-[1.1] tracking-[-0.03em] text-[#235c8a] md:text-[34px] lg:text-[38px]">
                  <CountUpNumber target={24} duration={1.4} />{" "}
                  <span>/ 7</span>
                </p>
                <p className="mt-[4px] text-[13px] font-semibold leading-[1.3] text-[#235c8a] md:text-[14.5px] lg:text-[15.5px]">
                  AQI Monitoring
                </p>
              </div>

              <div>
                <p className="text-[28px] font-bold leading-[1.1] tracking-[-0.03em] text-[#235c8a] md:text-[34px] lg:text-[38px]">
                  <CountUpNumber target={12} duration={1.4} />{" "}
                  <span>Months</span>
                </p>
                <p className="mt-[4px] text-[13px] font-semibold leading-[1.3] text-[#235c8a] md:text-[14.5px] lg:text-[15.5px]">
                  Maintenance
                </p>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.14}>
            <div className="mx-auto mt-[36px] w-full max-w-[360px] md:mx-0 md:mt-0 md:ml-auto md:max-w-[540px] lg:max-w-[580px]">
              <motion.div
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                transition={{ duration: 0.3, ease: PREMIUM_EASE }}
                className="relative rounded-[20px] border border-[#e3f0fb] bg-white p-[10px] pb-[12px] shadow-[0_20px_54px_-10px_rgba(57,136,181,0.22)] md:rounded-[26px] md:p-[14px] md:pb-[16px]"
              >
                <div className="relative w-full overflow-hidden rounded-[13px] border border-[#e8f2fb] bg-[#f8fbff] md:rounded-[18px]">
                  <Image
                    src="/maxcure/addons-aqi-monitor.webp"
                    alt="O2Cure live AQI monitor comparing indoor PM2.5 28 µg/m³ (Good, AQI 47) and outdoor PM2.5 111 µg/m³ (Very Unhealthy, AQI 269)"
                    width={1024}
                    height={522}
                    sizes="(min-width: 1024px) 552px, (min-width: 768px) 512px, 340px"
                    className="block h-auto w-full"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent motion-reduce:animate-none"
                    style={{ animation: "shimmer 5.5s ease-in-out infinite" }}
                  />
                </div>

                <div className="flex items-center justify-between px-[6px] pt-[12px] pb-[2px] md:px-[10px] md:pt-[14px] md:pb-[2px]">
                  <span className="inline-flex items-center gap-[6px] text-[11px] font-medium text-[#2186c4] md:text-[13px]">
                    <span
                      aria-hidden="true"
                      className="size-[6px] animate-pulse rounded-full bg-[#60b6df] motion-reduce:animate-none md:size-[7px]"
                    />
                    24/7 AQI monitoring
                  </span>

                  <span className="rounded-full bg-[#e3f3fe] px-[12px] py-[5px] text-[10px] font-medium text-[#2186c4] md:px-[16px] md:py-[6px] md:text-[12px]">
                    Live reading
                  </span>
                </div>
              </motion.div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
