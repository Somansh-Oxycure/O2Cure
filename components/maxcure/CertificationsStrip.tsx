"use client";

import Image from "next/image";
import { useState } from "react";

import { SectionReveal } from "@/components/maxcure/MaxCureMotion";
import { certifications } from "@/features/trust/content";

interface LogoEntry {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  isCroppedTuv?: boolean;
}

const EXCLUDED_MAIN_IDS = new Set(["cert-tuv", "cert-ul867"]);

const CORE_LOGOS: readonly LogoEntry[] = [
  {
    id: "maxcure-ce",
    src: "/maxcure/cert-ce.svg",
    alt: "CE certified",
    width: 39,
    height: 31,
  },
  {
    id: "maxcure-ul",
    src: "/maxcure/cert-ul-listed.svg",
    alt: "UL Listed certified",
    width: 66,
    height: 32,
  },
  {
    id: "maxcure-tuv",
    src: "/maxcure/cert-tuv.png",
    alt: "TÜV certified",
    width: 68,
    height: 70,
    isCroppedTuv: true,
  },
  {
    id: "maxcure-csa",
    src: "/maxcure/cert-csa.svg",
    alt: "CSA certified",
    width: 35,
    height: 34,
  },
  {
    id: "maxcure-etl",
    src: "/maxcure/cert-etl-intertek.svg",
    alt: "ETL Intertek certified",
    width: 51,
    height: 49,
  },
];

const MAIN_SITE_LOGOS: readonly LogoEntry[] = (() => {
  const seen = new Set<string>();
  const result: LogoEntry[] = [];

  for (const cert of certifications) {
    if (EXCLUDED_MAIN_IDS.has(cert.id) || seen.has(cert.id)) continue;
    if (!cert.badge.src) continue;
    seen.add(cert.id);
    result.push({
      id: cert.id,
      src: cert.badge.src,
      alt: cert.badge.alt,
      width: cert.badge.width ?? 92,
      height: cert.badge.height ?? 44,
    });
  }

  return result;
})();

const ALL_CERT_LOGOS: readonly LogoEntry[] = [...CORE_LOGOS, ...MAIN_SITE_LOGOS];

function CertLogoItem({ logo }: { logo: LogoEntry }) {
  if (logo.isCroppedTuv) {
    return (
      <div className="relative h-[36px] w-[35px] shrink-0 overflow-hidden md:h-[44px] md:w-[43px] lg:h-[50px] lg:w-[49px]">
        <Image
          src={logo.src}
          alt={logo.alt}
          width={logo.width}
          height={logo.height}
          className="pointer-events-none absolute top-0 -left-[20.57%] h-full w-[179.2%] max-w-none"
        />
      </div>
    );
  }

  return (
    <Image
      src={logo.src}
      alt={logo.alt}
      width={logo.width}
      height={logo.height}
      className="h-[38px] w-auto max-w-[92px] shrink-0 object-contain md:h-[44px] md:max-w-[124px] lg:h-[50px] lg:max-w-[138px]"
    />
  );
}

/**
 * Section 10: Clean moving certification logo strip showcasing MAXCure's 5 core
 * compliance marks and 12 deduplicated main-website certifications.
 */
export function CertificationsStrip() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section
      id="maxcure-certifications"
      aria-label="Certifications"
      className="w-full overflow-hidden bg-white pt-[56px] pb-[44px] md:py-16 lg:py-20"
    >
      <SectionReveal className="px-[22px] md:mx-auto md:max-w-[1040px] md:px-6 lg:max-w-[1080px]">
        <h2 className="text-center text-[32px] font-semibold leading-[1.13] tracking-[-0.02em] text-[#153954] md:text-[32px] lg:text-[38px]">
          <span className="block md:inline">Confidence, </span>
          <span className="block text-[#879baa] md:inline">
            backed by evidence
          </span>
        </h2>
      </SectionReveal>

      <div
        className="relative mt-[36px] w-full overflow-hidden py-1 md:mx-auto md:mt-[40px] md:max-w-[1040px] md:py-3 lg:max-w-[1080px]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent md:w-24 lg:w-32"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent md:w-24 lg:w-32"
        />

        <div
          className="flex w-max items-center motion-reduce:animate-none"
          style={{
            animation: "marquee-left 32s linear infinite",
            animationPlayState: isPaused ? "paused" : "running",
          }}
        >
          <ul className="flex shrink-0 items-center gap-[34px] pr-[34px] md:gap-[18px] md:pr-[18px] lg:gap-[22px] lg:pr-[22px]">
            {ALL_CERT_LOGOS.map((logo) => (
              <li
                key={logo.id}
                title={logo.alt}
                className="flex shrink-0 items-center justify-center md:h-[80px] md:min-w-[152px] md:rounded-2xl md:border md:border-[#e4eff8] md:bg-white md:px-6 md:py-3.5 md:shadow-[0_4px_16px_-8px_rgba(21,57,84,0.08)] md:transition-all md:duration-200 md:hover:-translate-y-0.5 md:hover:border-[#a8d4f2] md:hover:shadow-[0_12px_26px_-12px_rgba(37,118,186,0.22)] lg:h-[88px] lg:min-w-[168px]"
              >
                <CertLogoItem logo={logo} />
              </li>
            ))}
          </ul>

          <ul
            aria-hidden="true"
            className="flex shrink-0 items-center gap-[34px] pr-[34px] md:gap-[18px] md:pr-[18px] lg:gap-[22px] lg:pr-[22px]"
          >
            {ALL_CERT_LOGOS.map((logo) => (
              <li
                key={`dup-${logo.id}`}
                className="flex shrink-0 items-center justify-center md:h-[80px] md:min-w-[152px] md:rounded-2xl md:border md:border-[#e4eff8] md:bg-white md:px-6 md:py-3.5 md:shadow-[0_4px_16px_-8px_rgba(21,57,84,0.08)] md:transition-all md:duration-200 md:hover:-translate-y-0.5 md:hover:border-[#a8d4f2] md:hover:shadow-[0_12px_26px_-12px_rgba(37,118,186,0.22)] lg:h-[88px] lg:min-w-[168px]"
              >
                <CertLogoItem logo={logo} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
