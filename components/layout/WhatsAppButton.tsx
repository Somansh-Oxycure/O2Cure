"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { easings } from "@/components/motion/easings";

export function WhatsAppButton() {
  const prefersReducedMotion = useReducedMotion();
  const pathname = usePathname();
  const [showPrompt, setShowPrompt] = useState(true);

  useEffect(() => {
    setShowPrompt(true);
  }, [pathname]);

  const handleDismiss = () => {
    setShowPrompt(false);
  };

  // Entrance transition
  const entranceTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.5, ease: easings.premium, delay: 0.8 };

  // Idle floating transition (up and down)
  const floatTransition = prefersReducedMotion
    ? {}
    : {
        y: {
          duration: 3.5,
          repeat: Infinity,
          ease: easings.idle,
        },
      };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2.5">
      <AnimatePresence>
        {showPrompt && (
          <motion.div
            key="whatsapp-expert-prompt"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.28,
              ease: easings.premium,
            }}
            className="flex items-center gap-2 rounded-full border border-[#d6e9f7] bg-white/95 py-2 pr-2 pl-3.5 shadow-[0_12px_30px_-8px_rgba(21,57,84,0.22)] backdrop-blur-md"
          >
            <a
              href="https://wa.me/918010111177"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 whitespace-nowrap rounded-sm text-[13px] font-semibold text-[#153954] transition-colors hover:text-[#128C7E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]/50"
            >
              <span
                aria-hidden="true"
                className="size-2 shrink-0 rounded-full bg-[#25D366]"
              />
              <span>Talk to an air expert</span>
            </a>
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Close WhatsApp prompt"
              className="inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#52748c] transition-colors hover:bg-[#eef6fb] hover:text-[#153954] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]/50"
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href="https://wa.me/918010111177"
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-transparent shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]/50 lg:h-16 lg:w-16"
        aria-label="Chat with us on WhatsApp"
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        whileHover={{ scale: prefersReducedMotion ? 1 : 1.08 }}
        whileTap={{ scale: prefersReducedMotion ? 1 : 0.95 }}
        transition={entranceTransition}
      >
        <motion.div
          className="relative h-full w-full"
          animate={prefersReducedMotion ? {} : { y: [0, -5, 0] }}
          transition={floatTransition}
        >
          <Image
            src="/WhatsApp.svg"
            alt="WhatsApp logo"
            fill
            priority
            className="object-contain"
          />
        </motion.div>
      </motion.a>
    </div>
  );
}
