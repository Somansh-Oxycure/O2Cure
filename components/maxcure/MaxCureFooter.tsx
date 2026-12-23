"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Globe, Mail, Phone } from "lucide-react";
import Link from "next/link";

import { SectionReveal } from "@/components/maxcure/MaxCureMotion";
import { SocialIcon } from "@/features/footer/components/SocialIcon";
import { footerContent } from "@/features/footer/content";

/**
 * Section 14: Centered footer bar with contact details, social links,
 * and breathing closing display sign-off.
 */
export function MaxCureFooter() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <footer className="w-full border-t border-[#d8eaf6] bg-gradient-to-b from-[#f3f9fe] to-[#e6f3fc] px-[22px] pt-12 pb-12 md:px-6 md:pt-14 md:pb-14">
      <SectionReveal
        y={14}
        className="w-full md:mx-auto md:max-w-[1040px] lg:max-w-[1080px]"
      >
        {/* Contact + Socials */}
        <div className="flex flex-col items-center gap-4 border-b border-[#cfe3f2] pb-8 text-center">
          <div
            aria-label="Contact details"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-[13.5px] font-medium text-[#153954]"
          >
            <a
              href="tel:+918010111177"
              className="inline-flex items-center gap-2 rounded-sm transition-colors hover:text-[#1f7cc5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f7cc5]/40"
            >
              <Phone
                className="size-4 shrink-0 text-[#1f7cc5]"
                aria-hidden="true"
              />
              <span>+91 80101 11177</span>
            </a>
            <a
              href="mailto:info@o2cure.in"
              className="inline-flex items-center gap-2 rounded-sm transition-colors hover:text-[#1f7cc5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f7cc5]/40"
            >
              <Mail
                className="size-4 shrink-0 text-[#1f7cc5]"
                aria-hidden="true"
              />
              <span>info@o2cure.in</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-sm transition-colors hover:text-[#1f7cc5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f7cc5]/40"
            >
              <Globe
                className="size-4 shrink-0 text-[#1f7cc5]"
                aria-hidden="true"
              />
              <span>o2cure.in</span>
            </Link>
          </div>

          <div
            aria-label="Social links"
            className="flex items-center justify-center gap-4"
          >
            {footerContent.socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="inline-flex items-center justify-center rounded-md p-1 text-[#45667d] transition-all duration-200 hover:-translate-y-0.5 hover:text-[#1f7cc5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f7cc5]/40"
              >
                <SocialIcon
                  platform={social.platform}
                  className="size-[18px]"
                />
              </a>
            ))}
          </div>
        </div>

        <motion.p
          animate={
            prefersReducedMotion
              ? undefined
              : {
                opacity: [0.5, 0.8, 0.5],
                scale: [1, 1.015, 1],
              }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : {
                duration: 4.8,
                ease: "easeInOut",
                repeat: Infinity,
              }
          }
          className="mt-9 origin-left text-left text-[42px] font-semibold leading-[1.05] tracking-[-0.04em] text-[#3e879d] opacity-55 md:mt-10 md:origin-center md:text-center md:text-[38px] lg:text-[44px]"
        >
          Take a Deep
          <span className="block md:ml-3 md:inline">
            Breath{" "}
            <span
              aria-hidden="true"
              className="text-[44px] md:text-[36px] lg:text-[42px]"
            >
              🩵
            </span>
          </span>
        </motion.p>
      </SectionReveal>
    </footer>
  );
}
