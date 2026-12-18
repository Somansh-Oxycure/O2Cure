"use client";

import { SectionReveal } from "@/components/maxcure/MaxCureMotion";

const POLLUTANTS = [
  "Mould",
  "odour",
  "VOCs",
  "Bacteria",
  "Viruses",
  "Coronavirus",
  "Harmful Gases",
] as const;

/**
 * Horizontal marquee strip highlighting the indoor pollutants MAXCure clears.
 */
export function PollutantTicker() {
  return (
    <SectionReveal y={8}>
      <section
        aria-label="Pollutants cleared by MAXCure"
        className="relative flex h-[30px] w-full items-center overflow-hidden bg-[#277fca] md:h-[44px]"
      >
        <div className="relative z-10 flex h-full shrink-0 items-center bg-[#50b1d4] px-[12px] shadow-[4px_0_12px_rgba(39,127,202,0.45)] md:px-[20px] lg:px-[24px]">
          <span className="text-[9px] font-medium uppercase leading-none tracking-[0.06em] text-[#b5ebff] whitespace-nowrap md:text-[11.5px] md:tracking-[0.08em] lg:text-[12px]">
            BUILT TO CLEAR
          </span>
        </div>

        <div className="relative flex flex-1 items-center overflow-hidden">
          <div
            className="flex w-max shrink-0 items-center motion-reduce:animate-none"
            style={{ animation: "marquee-left 22s linear infinite" }}
          >
            <div className="flex shrink-0 items-center gap-[10px] pr-[10px] md:gap-[22px] md:pr-[22px] lg:gap-[28px] lg:pr-[28px]">
              {POLLUTANTS.map((item) => (
                <span
                  key={item}
                  className="inline-flex shrink-0 items-center rounded-full px-[12px] py-[4px] text-[11.5px] font-medium leading-[1.05] text-white whitespace-nowrap md:px-[12px] md:py-[4px] md:text-[14px] lg:text-[15px]"
                >
                  {item}
                </span>
              ))}
              <div
                aria-hidden="true"
                className="hidden shrink-0 items-center md:flex md:gap-[22px] lg:gap-[28px]"
              >
                {POLLUTANTS.map((item) => (
                  <span
                    key={`wide-a-${item}`}
                    className="inline-flex shrink-0 items-center rounded-full px-[12px] py-[4px] text-[11.5px] font-medium leading-[1.05] text-white whitespace-nowrap md:px-[12px] md:py-[4px] md:text-[14px] lg:text-[15px]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div
              aria-hidden="true"
              className="flex shrink-0 items-center gap-[10px] pr-[10px] md:gap-[22px] md:pr-[22px] lg:gap-[28px] lg:pr-[28px]"
            >
              {POLLUTANTS.map((item) => (
                <span
                  key={`dup-${item}`}
                  className="inline-flex shrink-0 items-center rounded-full px-[12px] py-[4px] text-[11.5px] font-medium leading-[1.05] text-white whitespace-nowrap md:px-[12px] md:py-[4px] md:text-[14px] lg:text-[15px]"
                >
                  {item}
                </span>
              ))}
              <div
                aria-hidden="true"
                className="hidden shrink-0 items-center md:flex md:gap-[22px] lg:gap-[28px]"
              >
                {POLLUTANTS.map((item) => (
                  <span
                    key={`wide-b-${item}`}
                    className="inline-flex shrink-0 items-center rounded-full px-[12px] py-[4px] text-[11.5px] font-medium leading-[1.05] text-white whitespace-nowrap md:px-[12px] md:py-[4px] md:text-[14px] lg:text-[15px]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </SectionReveal>
  );
}
