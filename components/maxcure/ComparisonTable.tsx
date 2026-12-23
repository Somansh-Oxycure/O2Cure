"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check, X } from "lucide-react";
import { useState } from "react";

import {
  RotatingFloralAccent,
  SectionReveal,
} from "@/components/maxcure/MaxCureMotion";
import { cn } from "@/lib/utils";

type CellValue = string | "yes" | "no";
type ComparisonColumnKey = "maxCure" | "roomPurifiers" | "otherFreshAir";

const COMPARISON_COLUMNS: readonly {
  key: ComparisonColumnKey;
  label: string;
}[] = [
    { key: "maxCure", label: "MAXCure" },
    { key: "roomPurifiers", label: "Room purifiers" },
    { key: "otherFreshAir", label: "Other fresh air systems" },
  ];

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
    maxCure: "Yes (with MAXCure Fresh & 365)",
    roomPurifiers: "no",
    otherFreshAir: "Yes",
  },
  {
    feature: "Air & surface treatment",
    maxCure: "PHI-Cell®",
    roomPurifiers: "Rarely",
    otherFreshAir: "Rarely",
  },
  {
    feature: "Heating & cooling",
    maxCure: "Yes (with MAXCure 365)",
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
  const prefersReducedMotion = useReducedMotion();
  const [hoveredCol, setHoveredCol] = useState<ComparisonColumnKey | null>(
    null,
  );
  const activeCol: ComparisonColumnKey = hoveredCol ?? "maxCure";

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
          <h2 className="text-[30px] font-bold leading-[1.14] tracking-[-0.03em] text-[#153954] md:text-[34px] lg:text-[40px]">
            MAXCure <span className="text-[#1f7cc5]">vs</span> others
          </h2>
          <p className="mt-[10px] text-[14.5px] font-normal leading-[1.6] text-[#52748c] md:mx-auto md:mt-[12px] md:max-w-[620px] md:text-[15.5px]">
            Compared with room purifiers and other fresh-air systems
          </p>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <div
            onMouseLeave={() => setHoveredCol(null)}
            className="relative z-10 mt-[24px] w-full overflow-hidden rounded-[22px] border border-[#e2f0fb] bg-white/95 px-[10px] pt-[12px] pb-[14px] shadow-[0_14px_36px_rgba(37,118,186,0.12)] backdrop-blur-md md:mx-auto md:mt-[32px] md:max-w-[980px] md:rounded-[22px] md:border-white/90 md:px-[14px] md:pt-[14px] md:pb-[16px] md:shadow-[0_16px_44px_rgba(37,118,186,0.14)]"
          >
            <div className="grid grid-cols-[27%_24%_24%_25%] items-stretch">
              <div className="flex items-center px-[6px] py-[10px] text-[11px] font-bold text-[#153954] md:px-5 md:py-3.5 md:text-[14px]">
                Feature
              </div>

              {COMPARISON_COLUMNS.map((col) => {
                const isActive = activeCol === col.key;
                const isHovered = hoveredCol === col.key;
                return (
                  <div
                    key={col.key}
                    onMouseEnter={() => setHoveredCol(col.key)}
                    className="relative flex cursor-pointer items-center justify-center"
                  >
                    <motion.div
                      aria-hidden="true"
                      initial={false}
                      animate={{ opacity: isActive ? 1 : 0 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.25,
                      }}
                      className="absolute inset-x-0 bottom-0 h-1/2 bg-[#dff1ff] md:bg-[#e0f1ff]"
                    />
                    <motion.div
                      initial={false}
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : {
                            y: isHovered ? -2 : 0,
                            scale: isHovered ? 1.03 : 1,
                          }
                      }
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 26,
                      }}
                      className={cn(
                        "relative z-10 flex h-full w-full items-center justify-center rounded-[14px] px-[4px] py-[10px] text-center text-[10.5px] font-bold leading-[1.2] transition-colors duration-200 md:px-5 md:py-3 md:text-[14px]",
                        isActive ? "text-white" : "text-[#153954]",
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="comparison-header-highlight"
                          aria-hidden="true"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : {
                                type: "spring",
                                stiffness: 380,
                                damping: 32,
                              }
                          }
                          className="absolute inset-0 -z-10 rounded-[14px] bg-[#1f7cc5] shadow-[0_6px_16px_rgba(31,124,197,0.28)]"
                        />
                      )}
                      <span>{col.label}</span>
                    </motion.div>
                  </div>
                );
              })}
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

                  {COMPARISON_COLUMNS.map((col) => {
                    const value = row[col.key];
                    const isActive = activeCol === col.key;
                    return (
                      <div
                        key={col.key}
                        onMouseEnter={() => setHoveredCol(col.key)}
                        className={cn(
                          "flex cursor-pointer items-center justify-center px-[4px] py-[13px] text-center text-[10.5px] leading-[1.25] transition-colors duration-300 md:px-5 md:py-3.5 md:text-[14px] lg:text-[15px]",
                          isActive
                            ? "bg-[#dff1ff] font-bold text-[#14589c] md:bg-[#e0f1ff]"
                            : "bg-transparent font-normal text-[#334e68]",
                          isLast ? "rounded-b-[14px]" : "",
                        )}
                      >
                        {value === "yes" || value === "no" ? (
                          <StatusBadge status={value} />
                        ) : (
                          value
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
