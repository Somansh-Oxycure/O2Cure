import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import type React from "react";

import { MAXCURE_FAQ_ITEMS } from "@/components/maxcure/faqData";
import { MaxCureExperience } from "@/components/maxcure/MaxCureExperience";
import { cn } from "@/lib/utils";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MAXCure | O₂Cure",
  description:
    "One Space. One Smart Solution. True HEPA and PHI Technology in three ways to fit your space: Loop, Fresh, and 365.",
  alternates: { canonical: "https://o2cure.in/maxcure" },
};

const maxCureFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: MAXCURE_FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function MaxCurePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(maxCureFaqJsonLd) }}
      />
      <div
        className={cn(
          plusJakartaSans.variable,
          plusJakartaSans.className,
          "relative min-h-screen w-full overflow-x-clip bg-[#F5F5F4] font-sans text-[#1C1C1C]",
        )}
        style={
          {
            "--font-sans":
              "var(--font-plus-jakarta-sans), ui-sans-serif, system-ui, sans-serif",
            "--font-heading":
              "var(--font-plus-jakarta-sans), ui-sans-serif, system-ui, sans-serif",
          } as React.CSSProperties
        }
      >
        <MaxCureExperience />
      </div>
    </>
  );
}
