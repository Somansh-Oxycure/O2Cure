"use client";

import { Fragment } from "react";

import type { MaxCureVariant } from "@/components/maxcure/MaxCureHero";
import { SectionReveal } from "@/components/maxcure/MaxCureMotion";
import { cn } from "@/lib/utils";

const MATRIX_VARIANTS: readonly MaxCureVariant[] = ["Fresh", "365", "Loop"];

type MatrixRowKey = "tagline" | "howItWorks" | "bestFor" | "animation";

const MATRIX_ROWS: readonly { key: MatrixRowKey; label: string }[] = [
  { key: "tagline", label: "Tagline" },
  { key: "howItWorks", label: "How it works" },
  { key: "bestFor", label: "Best for" },
  { key: "animation", label: "Animation" },
];

type VariantCopy = Record<MatrixRowKey, readonly string[]>;

const VARIANT_COPY: Record<MaxCureVariant, VariantCopy> = {
  Fresh: {
    tagline: ["Fresh air. Made clean."],
    howItWorks: ["Filters outdoor air", "and brings it inside."],
    bestFor: ["Closed-up, stuffy spaces."],
    animation: ["Outside → unit → rooms.", "CO₂ levels drop."],
  },
  "365": {
    tagline: ["Clean air. Perfect temperature."],
    howItWorks: ["Heats or cools fresh", "or recirculated air."],
    bestFor: ["Smog season and", "summer heat."],
    animation: ["Sun / snowflake toggle:", "warm to cool."],
  },
  Loop: {
    tagline: ["Built in. Always on."],
    howItWorks: ["Purifies indoor air", "through ducting."],
    bestFor: ["New builds, renovations", "and ducted spaces."],
    animation: ["Air circulates through", "ceiling ducts."],
  },
};

function MultilineText({ lines }: { lines: readonly string[] }) {
  return (
    <span>
      {lines.map((line, index) => (
        <Fragment key={line}>
          {index > 0 && <br />}
          {line}
        </Fragment>
      ))}
    </span>
  );
}

export interface VariantMatrixProps {
  activeVariant?: MaxCureVariant;
  onVariantChange?: (variant: MaxCureVariant) => void;
}

/**
 * Section 4: Interactive variant comparison cards comparing Fresh, 365, and
 * Loop configurations with synchronized active selection state.
 */
export function VariantMatrix({
  activeVariant = "Loop",
  onVariantChange,
}: VariantMatrixProps) {
  const activeCopy = VARIANT_COPY[activeVariant];

  return (
    <section
      aria-label="Choose your MaxCure"
      className="relative z-10 w-full overflow-hidden bg-[#f6fbff] px-[20px] py-[48px] md:px-6 md:py-[72px] lg:py-[88px]"
    >
      <SectionReveal>
        <h2 className="text-center text-[30px] font-bold leading-[1.15] tracking-[-0.03em] text-[#153954] md:text-[36px] lg:text-[42px]">
          Choose your{" "}
          <span className="inline-block bg-[#d6f5ff] px-[8px] py-[1px] text-[#153954]">
            MaxCure
          </span>
        </h2>
      </SectionReveal>

      <SectionReveal delay={0.08}>
        {/* Mobile tabbed card comparison */}
        <div className="mx-auto mt-[28px] max-w-[440px] md:hidden">
          <div
            role="tablist"
            aria-label="MaxCure variants"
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
                  MaxCure {variant}
                </button>
              );
            })}
          </div>

          <div className="mt-4 grid grid-cols-[112px_1fr] items-stretch gap-[10px]">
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
                  <div className="flex h-[84px] items-center px-[14px] text-[12.5px] font-bold leading-[1.3] text-[#0f508c]">
                    {row.label}
                  </div>
                </Fragment>
              ))}
            </div>

            {/* Mobile right active variant card */}
            <div className="flex flex-col rounded-[16px] border border-[#e4eff9] bg-white shadow-[0_6px_20px_-8px_rgba(37,118,186,0.14)]">
              <div className="flex h-[52px] items-center justify-center px-3">
                <span className="text-[14.5px] font-bold text-[#1d85d6]">
                  MaxCure {activeVariant}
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
                  <div className="flex h-[84px] items-center px-[16px] text-[12.5px] font-normal leading-[1.45] text-[#3c5064]">
                    <MultilineText lines={activeCopy[row.key]} />
                  </div>
                </Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop 4-column standalone cards */}
        <div className="mx-auto mt-[40px] hidden max-w-[980px] grid-cols-[148px_1fr_1fr_1fr] items-stretch gap-[16px] md:grid lg:mt-[48px] lg:max-w-[1040px] lg:grid-cols-[164px_1fr_1fr_1fr] lg:gap-[20px]">
          {/* Left blue label rail */}
          <div className="flex flex-col rounded-[18px] border border-[#c8e4fc]/80 bg-[#d8edff] shadow-[0_6px_20px_-8px_rgba(37,118,186,0.14)]">
            <div aria-hidden="true" className="h-[76px] lg:h-[82px]" />
            <div aria-hidden="true" className="h-px bg-transparent" />
            {MATRIX_ROWS.map((row, index) => (
              <Fragment key={row.key}>
                {index > 0 && (
                  <div
                    aria-hidden="true"
                    className="mx-[18px] h-px bg-[#bedcf7]/85"
                  />
                )}
                <div className="flex h-[108px] items-center px-[20px] text-[13.5px] font-bold leading-[1.3] text-[#0f508c] lg:h-[116px] lg:px-[24px] lg:text-[14.5px]">
                  {row.label}
                </div>
              </Fragment>
            ))}
          </div>

          {/* Three white variant cards */}
          {MATRIX_VARIANTS.map((variant) => {
            const isActive = activeVariant === variant;
            const copy = VARIANT_COPY[variant];
            return (
              <button
                key={`desktop-${variant}`}
                type="button"
                aria-pressed={isActive}
                onClick={() => onVariantChange?.(variant)}
                className={cn(
                  "flex cursor-pointer flex-col rounded-[18px] border bg-white text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d85d6]/50",
                  isActive
                    ? "border-[#8bc7f5] shadow-[0_12px_30px_-10px_rgba(29,133,214,0.20)] ring-1 ring-[#1d85d6]/20"
                    : "border-[#e4eff9] shadow-[0_6px_22px_-8px_rgba(37,118,186,0.12)] hover:-translate-y-[2px] hover:border-[#b5dbf8] hover:shadow-[0_12px_28px_-10px_rgba(29,133,214,0.18)]",
                )}
              >
                <div className="flex h-[76px] w-full items-center justify-center px-[20px] lg:h-[82px]">
                  <span className="text-[16px] font-bold text-[#1d85d6] lg:text-[17.5px]">
                    MaxCure {variant}
                  </span>
                </div>
                <div
                  aria-hidden="true"
                  className="mx-[22px] h-px bg-[#e8f0f7] lg:mx-[26px]"
                />
                {MATRIX_ROWS.map((row, index) => (
                  <Fragment key={row.key}>
                    {index > 0 && (
                      <div
                        aria-hidden="true"
                        className="mx-[22px] h-px bg-[#edf3f9] lg:mx-[26px]"
                      />
                    )}
                    <div className="flex h-[108px] w-full items-center px-[22px] text-[13.5px] font-normal leading-[1.55] text-[#3c5064] lg:h-[116px] lg:px-[26px] lg:text-[14.5px]">
                      <MultilineText lines={copy[row.key]} />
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
