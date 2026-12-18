"use client";

import { Check, X } from "lucide-react";

import {
  RotatingFloralAccent,
  SectionReveal,
} from "@/components/maxcure/MaxCureMotion";

type CellValue = string | "yes" | "no";

interface ComparisonRow {
  feature: string;
  maxCure: CellValue;
  roomPurifiers: CellValue;
  otherFreshAir: CellValue;
}

const COMPARISON_ROWS: readonly ComparisonRow[] = [
  {
    feature: "Coverage",
    maxCure: "Whole space",
    roomPurifiers: "One room",
    otherFreshAir: "Whole space",
  },
  {
    feature: "Filter depth",
    maxCure: "500 mm",
    roomPurifiers: "40–90 mm",
    otherFreshAir: "Varies",
  },
  {
    feature: "Fresh air & CO₂",
    maxCure: "yes",
    roomPurifiers: "no",
    otherFreshAir: "Rarely",
  },
  {
    feature: "Air & surface treatment",
    maxCure: "PHI-Cell®",
    roomPurifiers: "Rarely",
    otherFreshAir: "Rarely",
  },
  {
    feature: "Heating & cooling",
    maxCure: "Optional",
    roomPurifiers: "no",
    otherFreshAir: "Rarely",
  },
  {
    feature: "AQI guarantee",
    maxCure: "Below 50",
    roomPurifiers: "—",
    otherFreshAir: "Varies",
  },
  {
    feature: "Service",
    maxCure: "Proactive",
    roomPurifiers: "On request",
    otherFreshAir: "Varies",
  },
];

function StatusBadge({ status }: { status: "yes" | "no" }) {
  if (status === "yes") {
    return (
      <span
        aria-label="Included"
        className="inline-flex size-[20px] items-center justify-center rounded-full bg-[#22c55e] text-white shadow-[0_2px_6px_rgba(34,197,94,0.3)] md:size-[22px]"
      >
        <Check
          aria-hidden="true"
          className="size-[12px] stroke-[3] md:size-[13px]"
        />
      </span>
    );
  }

  return (
    <span
      aria-label="Not included"
      className="inline-flex size-[20px] items-center justify-center rounded-full bg-[#e11d48] text-white shadow-[0_2px_6px_rgba(225,29,72,0.3)] md:size-[22px]"
    >
      <X
        aria-hidden="true"
        className="size-[12px] stroke-[3] md:size-[13px]"
      />
    </span>
  );
}

/**
 * Section 8: Three-way comparison table contrasting MAXCure against room
 * purifiers and other fresh air systems, with an in-place rotating 3D floral accent.
 */
export function ComparisonTable() {
  return (
    <section
      aria-label="MAXCure versus others"
      className="relative z-20 w-full overflow-x-clip px-[22px] py-[64px] md:px-6 md:py-16 lg:py-20"
      style={{
        backgroundImage:
          "linear-gradient(128.4deg, #f7fbff 0%, #eaf6ff 71.43%)",
      }}
    >
      <RotatingFloralAccent
        direction="cw"
        duration={16}
        className="-top-[56px] -left-[34px] z-20 size-[124px] md:-top-[95px] md:-left-[95px] md:size-[220px] lg:-top-[115px] lg:-left-[110px] lg:size-[260px]"
      />
      <RotatingFloralAccent
        direction="ccw"
        duration={18}
        className="-right-[34px] -bottom-[56px] z-20 size-[124px] md:-right-[95px] md:-bottom-[95px] md:size-[220px] lg:-right-[110px] lg:-bottom-[115px] lg:size-[260px]"
      />

      <div className="relative z-10 w-full md:mx-auto md:max-w-[1040px] lg:max-w-[1080px]">
        <SectionReveal className="relative z-10 text-center">
          <h2 className="text-[32px] font-semibold leading-[1.13] tracking-[-0.02em] text-[#153954] md:text-[32px] md:leading-[1.15] lg:text-[38px]">
            MAXCure vs. others
          </h2>
          <p className="mt-[12px] text-[15px] font-normal leading-[1.65] text-[#52748c] md:mx-auto md:max-w-[620px] md:text-[15px]">
            An integrated approach compared with conventional floor-standing air
            purifiers.
          </p>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <div className="relative z-10 mt-[24px] w-full overflow-hidden rounded-[22px] border border-[#e2f0fb] bg-white/95 px-[10px] pt-[12px] pb-[14px] shadow-[0_14px_36px_rgba(37,118,186,0.12)] backdrop-blur-md md:mx-auto md:mt-[32px] md:max-w-[980px] md:rounded-[22px] md:border-white/90 md:px-[14px] md:pt-[14px] md:pb-[16px] md:shadow-[0_16px_44px_rgba(37,118,186,0.14)]">
            <div className="grid grid-cols-[27%_24%_24%_25%] items-stretch">
              <div className="flex items-center px-[6px] py-[10px] text-[11px] font-bold text-[#153954] md:px-5 md:py-3.5 md:text-[14px]">
                Feature
              </div>
              <div className="relative flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1/2 bg-[#dff1ff] md:bg-[#e0f1ff]"
                />
                <div className="relative z-10 flex w-full items-center justify-center rounded-[14px] bg-[#1f7cc5] px-[6px] py-[12px] text-center text-[11px] font-bold text-white shadow-[0_6px_16px_rgba(31,124,197,0.28)] md:px-5 md:py-3 md:text-[14px]">
                  MAXCure
                </div>
              </div>
              <div className="flex items-center justify-center px-[4px] py-[10px] text-center text-[10.5px] font-bold leading-[1.2] text-[#153954] md:px-5 md:py-3.5 md:text-[14px]">
                Room purifiers
              </div>
              <div className="flex items-center justify-center px-[4px] py-[10px] text-center text-[10.5px] font-bold leading-[1.2] text-[#153954] md:px-5 md:py-3.5 md:text-[14px]">
                Other fresh air systems
              </div>
            </div>

            {COMPARISON_ROWS.map((row, index) => {
              const isLast = index === COMPARISON_ROWS.length - 1;
              return (
                <div
                  key={row.feature}
                  className="grid grid-cols-[27%_24%_24%_25%] border-t border-[#e6f1fa]"
                >
                  <div className="flex items-center px-[6px] py-[13px] text-[10.5px] font-medium leading-[1.3] text-[#153954] md:px-5 md:py-3.5 md:text-[14px] lg:text-[15px]">
                    {row.feature}
                  </div>

                  <div
                    className={`flex items-center justify-center bg-[#dff1ff] px-[5px] py-[13px] text-center text-[10.5px] font-bold leading-[1.25] text-[#14589c] md:bg-[#e0f1ff] md:px-5 md:py-3.5 md:text-[14px] lg:text-[15px] ${
                      isLast ? "rounded-b-[14px]" : ""
                    }`}
                  >
                    {row.maxCure === "yes" || row.maxCure === "no" ? (
                      <StatusBadge status={row.maxCure} />
                    ) : (
                      row.maxCure
                    )}
                  </div>

                  <div className="flex items-center justify-center px-[4px] py-[13px] text-center text-[10.5px] font-normal leading-[1.25] text-[#334e68] md:px-5 md:py-3.5 md:text-[14px] lg:text-[15px]">
                    {row.roomPurifiers === "yes" || row.roomPurifiers === "no" ? (
                      <StatusBadge status={row.roomPurifiers} />
                    ) : (
                      row.roomPurifiers
                    )}
                  </div>

                  <div className="flex items-center justify-center px-[4px] py-[13px] text-center text-[10.5px] font-normal leading-[1.25] text-[#334e68] md:px-5 md:py-3.5 md:text-[14px] lg:text-[15px]">
                    {row.otherFreshAir === "yes" || row.otherFreshAir === "no" ? (
                      <StatusBadge status={row.otherFreshAir} />
                    ) : (
                      row.otherFreshAir
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
