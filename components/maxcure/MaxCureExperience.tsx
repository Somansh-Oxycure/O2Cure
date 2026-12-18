"use client";

import { useState } from "react";

import { AddonsMonitor } from "@/components/maxcure/AddonsMonitor";
import { CertificationsStrip } from "@/components/maxcure/CertificationsStrip";
import { ComparisonTable } from "@/components/maxcure/ComparisonTable";
import { ConfigureForm } from "@/components/maxcure/ConfigureForm";
import { FaqAccordion } from "@/components/maxcure/FaqAccordion";
import { FiltrationProcess } from "@/components/maxcure/FiltrationProcess";
import { InstallationsCarousel } from "@/components/maxcure/InstallationsCarousel";
import { MaxCureFooter } from "@/components/maxcure/MaxCureFooter";
import { MaxCureHeader } from "@/components/maxcure/MaxCureHeader";
import {
  MaxCureHero,
  type MaxCureVariant,
} from "@/components/maxcure/MaxCureHero";
import { PollutantTicker } from "@/components/maxcure/PollutantTicker";
import { MaxCureTestimonials } from "@/components/maxcure/TestimonialsSection";
import { TriCureTech } from "@/components/maxcure/TriCureTech";
import { VariantMatrix } from "@/components/maxcure/VariantMatrix";

/**
 * Client orchestrator connecting Loop / Fresh / 365 variant state across the
 * Hero, Variant Matrix, and Consultation Form.
 */
export function MaxCureExperience() {
  const [selectedVariant, setSelectedVariant] =
    useState<MaxCureVariant>("Loop");
  const [hasExplicitSelection, setHasExplicitSelection] = useState(false);

  const handleVariantChange = (variant: MaxCureVariant) => {
    setSelectedVariant(variant);
    setHasExplicitSelection(true);
  };

  return (
    <>
      <MaxCureHeader />
      <main id="maxcure-main" className="w-full">
        <MaxCureHero
          activeVariant={selectedVariant}
          onVariantChange={handleVariantChange}
        />
        <PollutantTicker />
        <VariantMatrix
          activeVariant={selectedVariant}
          onVariantChange={handleVariantChange}
        />
        <AddonsMonitor />
        <TriCureTech />
        <InstallationsCarousel />
        <ComparisonTable />
        <FiltrationProcess />
        <CertificationsStrip />
        <MaxCureTestimonials />
        <FaqAccordion />
        <ConfigureForm
          syncedVariant={hasExplicitSelection ? selectedVariant : undefined}
        />
      </main>
      <MaxCureFooter />
    </>
  );
}
