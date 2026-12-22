"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check, X } from "lucide-react";
import { Fragment, useState } from "react";

import type { MaxCureVariant } from "@/components/maxcure/MaxCureHero";
import { SectionReveal } from "@/components/maxcure/MaxCureMotion";
import { cn } from "@/lib/utils";

const MATRIX_VARIANTS: readonly MaxCureVariant[] = ["Loop", "Fresh", "365"];

type MatrixRowKey =
  | "coverage"
  | "filterDepth"
  | "treatment"
  | "freshAir"
  | "heatingCooling";

type CellValue = string | "yes" | "no";

const MATRIX_ROWS: readonly { key: MatrixRowKey; label: string }[] = [
  { key: "coverage", label: "Coverage" },
  { key: "filterDepth", label: "Filter depth" },
  { key: "treatment", label: "Air & surface treatment" },
  { key: "freshAir", label: "Fresh air & CO₂" },
  { key: "heatingCooling", label: "Heating & cooling" },
];

type VariantCopy = Record<MatrixRowKey, CellValue>;

const VARIANT_COPY: Record<MaxCureVariant, VariantCopy> = {
  Loop: {
    coverage: "Whole space",
    filterDepth: "500 mm",
    treatment: "PHI-Cell®",
    freshAir: "no",
    heatingCooling: "no",
  },
  Fresh: {
    coverage: "Whole space",
    filterDepth: "500 mm",
    treatment: "PHI-Cell®",
    freshAir: "yes",
    heatingCooling: "no",
  },
  "365": {
    coverage: "Whole space",
    filterDepth: "500 mm",
    treatment: "PHI-Cell®",
    freshAir: "yes",
    heatingCooling: "yes",
  },
};

function CellContent({ value }: { value: CellValue }) {
  if (value === "yes") {
    return (
      <span
        aria-label="Included"
        className="inline-flex size-[24px] items-center justify-center rounded-full bg-[#22c55e] text-white shadow-[0_2px_6px_rgba(34,197,94,0.3)] md:size-[26px]"
      >
        <Check
          aria-hidden="true"
          className="size-[13px] stroke-[3] md:size-[14px]"
        />
      </span>
    );
  }

  if (value === "no") {
    return (
      <span
        aria-label="Not included"
        className="inline-flex size-[24px] items-center justify-center rounded-full bg-[#e11d48] text-white shadow-[0_2px_6px_rgba(225,29,72,0.3)] md:size-[26px]"
      >
        <X
          aria-hidden="true"
          className="size-[13px] stroke-[3] md:size-[14px]"
        />
      </span>
    );
  }

  return <span>{value}</span>;
}

export interface VariantMatrixProps {
  activeVariant?: MaxCureVariant;
  onVariantChange?: (variant: MaxCureVariant) => void;
}

/**
 * Section 4: Interactive variant comparison cards comparing Loop, Fresh, and
 * 365 configurations with synchronized active selection state.
 */
export function VariantMatrix({
  activeVariant = "Loop",
  onVariantChange,
}: VariantMatrixProps) {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredVariant, setHoveredVariant] =
    useState<MaxCureVariant | null>(null);
  const highlightedVariant = hoveredVariant ?? activeVariant;
  const activeCopy = VARIANT_COPY[activeVariant];

  return (
    <section
      aria-label="Choose your MAXCure"
      className="relative z-10 w-full overflow-hidden px-[20px] py-[48px] md:px-6 md:py-[72px] lg:py-[88px]"
      style={{
        backgroundImage:
          "linear-gradient(128.4deg, #f7fbff 0%, #eaf6ff 71.43%)",
      }}
    >
      <SectionReveal>
        <h2 className="text-center text-[30px] font-bold leading-[1.14] tracking-[-0.03em] text-[#153954] md:text-[34px] lg:text-[40px]">
          Choose your{" "}
          <span className="inline-block bg-[#d6f5ff] px-[8px] py-[1px] text-[#153954]">
            MAXCure
          </span>
        </h2>
      </SectionReveal>

      <SectionReveal delay={0.08}>
        {/* Mobile tabbed card comparison */}
        <div className="mx-auto mt-[28px] max-w-[440px] md:hidden">
          <div
            role="tablist"
            aria-label="MAXCure variants"
            className="grid grid-cols-3 gap-2"
          >
            {MATRIX_VARIANTS.map((variant) => {
              const isActive = activeVariant === variant;
              return (
                <button
                  key={variant}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onVariantChange?.(variant)}
                  className={cn(
                    "cursor-pointer rounded-full border px-2 py-2.5 text-center text-[12.5px] font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d85d6]/50",
                    isActive
                      ? "border-[#1d85d6] bg-[#1d85d6] text-white shadow-[0_6px_16px_-4px_rgba(29,133,214,0.35)]"
                      : "border-[#cfe5f8] bg-white text-[#1d85d6] hover:border-[#8bc7f5]",
                  )}
                >
                  MAXCure {variant}
                </button>
              );
            })}
          </div>

          <div className="mt-4 grid grid-cols-[136px_1fr] items-stretch gap-[10px]">
            {/* Mobile left blue label rail */}
            <div className="flex flex-col rounded-[16px] border border-[#c8e4fc]/80 bg-[#d8edff] shadow-[0_6px_20px_-8px_rgba(37,118,186,0.14)]">
              <div aria-hidden="true" className="h-[52px]" />
              <div aria-hidden="true" className="h-px bg-transparent" />
              {MATRIX_ROWS.map((row, index) => (
                <Fragment key={row.key}>
                  {index > 0 && (
                    <div
                      aria-hidden="true"
                      className="mx-[12px] h-px bg-[#bedcf7]/85"
                    />
                  )}
                  <div className="flex h-[72px] items-center px-[14px] text-[12.5px] font-bold leading-[1.3] text-[#0f508c]">
                    {row.label}
                  </div>
                </Fragment>
              ))}
            </div>

            {/* Mobile right active variant card */}
            <div className="flex flex-col rounded-[16px] border border-[#e4eff9] bg-white shadow-[0_6px_20px_-8px_rgba(37,118,186,0.14)]">
              <div className="flex h-[52px] items-center justify-center px-3">
                <span className="text-[14.5px] font-bold text-[#1d85d6]">
                  MAXCure {activeVariant}
                </span>
              </div>
              <div
                aria-hidden="true"
                className="mx-[16px] h-px bg-[#e8f0f7]"
              />
              {MATRIX_ROWS.map((row, index) => (
                <Fragment key={row.key}>
                  {index > 0 && (
                    <div
                      aria-hidden="true"
                      className="mx-[16px] h-px bg-[#edf3f9]"
                    />
                  )}
                  <div className="flex h-[72px] items-center justify-center px-[16px] text-center text-[13px] font-semibold leading-[1.4] text-[#3c5064]">
                    <CellContent value={activeCopy[row.key]} />
                  </div>
                </Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop 4-column standalone cards */}
        <div
          onMouseLeave={() => setHoveredVariant(null)}
          className="mx-auto mt-[40px] hidden max-w-[980px] grid-cols-[190px_1fr_1fr_1fr] items-stretch gap-[16px] md:grid lg:mt-[48px] lg:max-w-[1040px] lg:grid-cols-[210px_1fr_1fr_1fr] lg:gap-[20px]"
        >
          {/* Left blue label rail */}
          <div className="flex flex-col rounded-[18px] border border-[#c8e4fc]/80 bg-[#d8edff] shadow-[0_6px_20px_-8px_rgba(37,118,186,0.14)]">
            <div aria-hidden="true" className="h-[72px] lg:h-[78px]" />
            <div aria-hidden="true" className="h-px bg-transparent" />
            {MATRIX_ROWS.map((row, index) => (
              <Fragment key={row.key}>
                {index > 0 && (
                  <div
                    aria-hidden="true"
                    className="mx-[18px] h-px bg-[#bedcf7]/85"
                  />
                )}
                <div className="flex h-[82px] items-center px-[20px] text-[13.5px] font-bold leading-[1.3] text-[#0f508c] lg:h-[88px] lg:px-[24px] lg:text-[14.5px]">
                  {row.label}
                </div>
              </Fragment>
            ))}
          </div>

          {/* Three variant cards with sliding header highlight */}
          {MATRIX_VARIANTS.map((variant) => {
            const isActive = activeVariant === variant;
            const isHighlighted = highlightedVariant === variant;
            const isHovered = hoveredVariant === variant;
            const copy = VARIANT_COPY[variant];
            return (
              <button
                key={`desktop-${variant}`}
                type="button"
                aria-pressed={isActive}
                onClick={() => onVariantChange?.(variant)}
                onMouseEnter={() => setHoveredVariant(variant)}
                onFocus={() => setHoveredVariant(variant)}
                onBlur={() => setHoveredVariant(null)}
                className={cn(
                  "flex cursor-pointer flex-col rounded-[18px] border text-center transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d85d6]/50",
                  isHighlighted
                    ? "border-[#8bc7f5] bg-[#e0f1ff] shadow-[0_12px_30px_-10px_rgba(29,133,214,0.20)] ring-1 ring-[#1d85d6]/20"
                    : "border-[#e4eff9] bg-white shadow-[0_6px_22px_-8px_rgba(37,118,186,0.12)]",
                )}
              >
                <div className="relative flex h-[72px] w-full items-center justify-center px-[8px] pt-[8px] lg:h-[78px]">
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
                      "relative z-10 flex h-full w-full items-center justify-center rounded-[14px] px-[16px] text-[16px] font-bold transition-colors duration-200 lg:text-[17.5px]",
                      isHighlighted ? "text-white" : "text-[#153954]",
                    )}
                  >
                    {isHighlighted && (
                      <motion.span
                        layoutId="variant-matrix-header-highlight"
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
                    <span>MAXCure {variant}</span>
                  </motion.div>
                </div>
                <div
                  aria-hidden="true"
                  className={cn(
                    "mx-[22px] mt-[8px] h-px transition-colors duration-300 lg:mx-[26px]",
                    isHighlighted ? "bg-[#c3e1fa]" : "bg-[#e8f0f7]",
                  )}
                />
                {MATRIX_ROWS.map((row, index) => (
                  <Fragment key={row.key}>
                    {index > 0 && (
                      <div
                        aria-hidden="true"
                        className={cn(
                          "mx-[22px] h-px transition-colors duration-300 lg:mx-[26px]",
                          isHighlighted ? "bg-[#cde6fc]" : "bg-[#edf3f9]",
                        )}
                      />
                    )}
                    <div
                      className={cn(
                        "flex h-[82px] w-full items-center justify-center px-[22px] text-[14px] leading-[1.4] transition-colors duration-300 lg:h-[88px] lg:px-[26px] lg:text-[15px]",
                        isHighlighted
                          ? "font-bold text-[#14589c]"
                          : "font-semibold text-[#3c5064]",
                      )}
                    >
                      <CellContent value={copy[row.key]} />
                    </div>
                  </Fragment>
                ))}
              </button>
            );
          })}
        </div>
      </SectionReveal>
    </section>
  );
}
