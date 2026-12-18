"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

import { SectionReveal } from "@/components/maxcure/MaxCureMotion";
import { formatBrandText } from "@/lib/brand";

/**
 * Section 6: TriCure™ Technology stacked horizontal glass cards with
 * multi-plane scroll parallax, amplified levitation, and depth-of-field echoes.
 */
export function TriCureTech() {
  const prefersReducedMotion = useReducedMotion();
  const card1Ref = useRef<HTMLElement>(null);
  const card2Ref = useRef<HTMLElement>(null);
  const card3Ref = useRef<HTMLElement>(null);

  const { scrollYProgress: progress1 } = useScroll({
    target: card1Ref,
    offset: ["start end", "end start"],
  });
  const { scrollYProgress: progress2 } = useScroll({
    target: card2Ref,
    offset: ["start end", "end start"],
  });
  const { scrollYProgress: progress3 } = useScroll({
    target: card3Ref,
    offset: ["start end", "end start"],
  });

  const fgY1 = useTransform(progress1, [0, 1], [18, -18]);
  const fgRotate1 = useTransform(progress1, [0, 1], [-4, 4]);

  const fgY2 = useTransform(progress2, [0, 1], [18, -18]);
  const fgRotate2 = useTransform(progress2, [0, 1], [-4, 4]);
  const bgY2 = useTransform(progress2, [0, 1], [32, -32]);

  const fgY3 = useTransform(progress3, [0, 1], [18, -18]);
  const fgRotate3 = useTransform(progress3, [0, 1], [-4, 4]);
  const bgY3 = useTransform(progress3, [0, 1], [32, -32]);

  return (
    <section
      id="technology"
      aria-label="TriCure Technology"
      className="relative w-full scroll-mt-[84px] overflow-hidden bg-gradient-to-b from-[#f5faff] via-[#ebf6ff] to-[#def0ff] px-[20px] py-[48px] md:px-6 md:py-16 lg:py-20"
    >
      {/* Silky diagonal icy-blue ambient light ribbons */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[60px] right-[-80px] h-[260px] w-[320px] -rotate-[32deg] rounded-full bg-gradient-to-r from-[#bfe4ff]/55 via-[#e4f4ff]/70 to-transparent blur-[28px] md:h-[360px] md:w-[540px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[210px] -left-[110px] h-[220px] w-[340px] -rotate-[28deg] rounded-full bg-gradient-to-r from-[#cbeaff]/50 via-[#e8f6ff]/65 to-transparent blur-[32px] md:h-[360px] md:w-[540px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[70px] right-[-60px] h-[240px] w-[360px] -rotate-[30deg] rounded-full bg-gradient-to-r from-[#bfe3ff]/60 via-[#e1f2ff]/70 to-transparent blur-[26px] md:h-[360px] md:w-[540px]"
      />

      <div className="relative z-10 w-full md:mx-auto md:max-w-[1040px] lg:max-w-[1080px]">
        <SectionReveal>
          <p className="relative z-10 text-center text-[11px] font-bold uppercase tracking-[0.14em] text-[#1d429b] md:text-[12px] md:tracking-[0.15em] lg:text-[13px]">
            BEYOND ONE DIMENSION
          </p>
          <h2 className="relative z-10 mt-[8px] text-center text-[28px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#0b1e40] md:mt-[10px] md:text-[32px] md:leading-[1.15] lg:text-[38px]">
            {formatBrandText("O2Cure’s TriCure™ Technology")}
          </h2>
        </SectionReveal>

        <div className="relative z-10 mt-[26px] flex flex-col gap-[16px] md:mt-[32px] md:grid md:grid-cols-3 md:items-stretch md:gap-[16px] lg:gap-[20px]">
          {/* Card 1: Particles */}
          <SectionReveal delay={0.04} className="md:h-full">
            <article
              ref={card1Ref}
              className="relative flex min-h-[168px] w-full items-center justify-between overflow-hidden rounded-[22px] border border-white/95 bg-white/75 px-[20px] py-[22px] shadow-[0_14px_34px_-12px_rgba(37,118,186,0.20),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-md md:h-full md:min-h-[240px] md:flex-col-reverse md:items-start md:justify-between md:rounded-[22px] md:p-[22px] lg:p-[24px]"
            >
              <div className="relative z-10 w-[52%] pr-[6px] md:w-full md:pr-0 md:pt-[12px]">
                <h3 className="text-[24px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#0b1e40] md:text-[20px] lg:text-[22px]">
                  Particles
                </h3>
                <p className="mt-[8px] text-[13.5px] font-medium leading-[1.45] text-[#283b54] md:mt-[6px] md:text-[14px] md:leading-[1.5]">
                  True HEPA filters fine dust and PM2.5.
                </p>
              </div>

              <div className="relative z-10 flex w-[48%] items-center justify-end md:h-[132px] md:w-full md:justify-center">
                <motion.div
                  aria-hidden="true"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          scaleX: [1, 0.76, 1],
                          opacity: [0.45, 0.16, 0.45],
                        }
                  }
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : { duration: 3.8, ease: "easeInOut", repeat: Infinity }
                  }
                  className="pointer-events-none absolute right-[12px] bottom-[-6px] h-[16px] w-[110px] rounded-full bg-[#4da8e8] blur-[10px] md:right-auto md:bottom-[2px] md:w-[110px]"
                />
                <motion.div
                  style={
                    prefersReducedMotion
                      ? undefined
                      : { y: fgY1, rotate: fgRotate1 }
                  }
                  className="relative z-10 -mr-[8px] md:mr-0"
                >
                  <motion.div
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : {
                            y: [0, -12, 0],
                            rotate: [-1.5, 2.5, -1.5],
                            scale: [1, 1.045, 1],
                          }
                    }
                    transition={
                      prefersReducedMotion
                        ? undefined
                        : { duration: 3.8, ease: "easeInOut", repeat: Infinity }
                    }
                  >
                    <Image
                      src="/maxcure/tricure-hepa-filter.png"
                      alt="3D blue True HEPA filter capturing fine dust and PM2.5 particles"
                      width={209}
                      height={191}
                      className="h-auto w-[166px] max-w-none object-contain md:w-[138px]"
                    />
                  </motion.div>
                </motion.div>
              </div>
            </article>
          </SectionReveal>

          {/* Card 2: Microbes */}
          <SectionReveal delay={0.08} className="md:h-full">
            <article
              ref={card2Ref}
              className="relative flex min-h-[168px] w-full items-center justify-between overflow-hidden rounded-[22px] border border-white/95 bg-white/75 px-[20px] py-[22px] shadow-[0_14px_34px_-12px_rgba(37,118,186,0.20),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-md md:h-full md:min-h-[240px] md:flex-col-reverse md:items-start md:justify-between md:rounded-[22px] md:p-[22px] lg:p-[24px]"
            >
              <div className="relative z-10 w-[50%] pr-[6px] md:w-full md:pr-0 md:pt-[12px]">
                <h3 className="text-[24px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#0b1e40] md:text-[20px] lg:text-[22px]">
                  Microbes
                </h3>
                <p className="mt-[8px] text-[13.5px] font-medium leading-[1.45] text-[#283b54] md:mt-[6px] md:text-[14px] md:leading-[1.5]">
                  PHI technology helps reduce airborne microbes.
                </p>
              </div>

              <div className="relative z-10 flex w-[50%] items-center justify-center md:h-[132px] md:w-full">
              <motion.div
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        scaleX: [1, 0.76, 1],
                        opacity: [0.45, 0.16, 0.45],
                      }
                }
                transition={
                  prefersReducedMotion
                    ? undefined
                    : { duration: 4.2, ease: "easeInOut", repeat: Infinity }
                }
                className="pointer-events-none absolute bottom-[-8px] h-[16px] w-[100px] rounded-full bg-[#4da8e8] blur-[10px]"
              />

              {/* Background bokeh parallax plane */}
              <motion.div
                aria-hidden="true"
                style={prefersReducedMotion ? undefined : { y: bgY2 }}
                className="pointer-events-none absolute inset-0"
              >
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          y: [6, -10, 6],
                          x: [-4, 4, -4],
                          opacity: [0.35, 0.65, 0.35],
                        }
                  }
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : { duration: 3.4, ease: "easeInOut", repeat: Infinity }
                  }
                  className="absolute top-[2px] left-[-6px] md:left-[24px]"
                >
                  <Image
                    src="/maxcure/tricure-microbe.png"
                    alt=""
                    width={32}
                    height={32}
                    aria-hidden="true"
                    className="size-[28px] object-contain blur-[1.5px]"
                  />
                </motion.div>
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          y: [-8, 8, -8],
                          x: [4, -4, 4],
                          opacity: [0.35, 0.65, 0.35],
                        }
                  }
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : { duration: 4.8, ease: "easeInOut", repeat: Infinity }
                  }
                  className="absolute bottom-[-4px] left-[2px] md:left-[24px]"
                >
                  <Image
                    src="/maxcure/tricure-microbe.png"
                    alt=""
                    width={32}
                    height={32}
                    aria-hidden="true"
                    className="size-[32px] rotate-[22deg] object-contain blur-[1.5px]"
                  />
                </motion.div>
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          y: [5, -9, 5],
                          x: [-3, 3, -3],
                          opacity: [0.35, 0.65, 0.35],
                        }
                  }
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : { duration: 3.9, ease: "easeInOut", repeat: Infinity }
                  }
                  className="absolute top-[6px] right-[0px] md:right-[24px]"
                >
                  <Image
                    src="/maxcure/tricure-microbe.png"
                    alt=""
                    width={32}
                    height={32}
                    aria-hidden="true"
                    className="size-[26px] -rotate-[18deg] object-contain blur-[1.5px]"
                  />
                </motion.div>
              </motion.div>

              {/* Foreground main microbe plane */}
              <motion.div
                style={
                  prefersReducedMotion
                    ? undefined
                    : { y: fgY2, rotate: fgRotate2 }
                }
                className="relative z-10"
              >
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          y: [0, -13, 0],
                          rotate: [-14, -6, -14],
                          scale: [1, 1.05, 1],
                        }
                  }
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : { duration: 4.2, ease: "easeInOut", repeat: Infinity }
                  }
                >
                  <Image
                    src="/maxcure/tricure-microbe.png"
                    alt="3D blue glass microbe targeted by PHI technology"
                    width={140}
                    height={140}
                    className="size-[126px] object-contain md:size-[108px]"
                  />
                </motion.div>
              </motion.div>
            </div>
          </article>
        </SectionReveal>

        {/* Card 3: Gases */}
        <SectionReveal delay={0.12} className="md:h-full">
          <article
            ref={card3Ref}
            className="relative flex min-h-[168px] w-full items-center justify-between overflow-hidden rounded-[22px] border border-white/95 bg-white/75 px-[20px] py-[22px] shadow-[0_14px_34px_-12px_rgba(37,118,186,0.20),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-md md:h-full md:min-h-[240px] md:flex-col-reverse md:items-start md:justify-between md:rounded-[22px] md:p-[22px] lg:p-[24px]"
          >
            <div className="relative z-10 w-[52%] pr-[6px] md:w-full md:pr-0 md:pt-[12px]">
              <h3 className="text-[24px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#0b1e40] md:text-[20px] lg:text-[22px]">
                Gases
              </h3>
              <p className="mt-[8px] text-[13.5px] font-medium leading-[1.45] text-[#283b54] md:mt-[6px] md:text-[14px] md:leading-[1.5]">
                Gas filters can be tailored to your space.
              </p>
            </div>

            <div className="relative z-10 flex w-[48%] items-center justify-center md:h-[132px] md:w-full">
              <motion.div
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        scaleX: [1, 0.76, 1],
                        opacity: [0.45, 0.16, 0.45],
                      }
                }
                transition={
                  prefersReducedMotion
                    ? undefined
                    : { duration: 4.0, ease: "easeInOut", repeat: Infinity }
                }
                className="pointer-events-none absolute bottom-[-6px] h-[14px] w-[96px] rounded-full bg-[#4da8e8] blur-[9px]"
              />

              {/* Background bokeh parallax plane */}
              <motion.div
                aria-hidden="true"
                style={prefersReducedMotion ? undefined : { y: bgY3 }}
                className="pointer-events-none absolute inset-0"
              >
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          y: [7, -9, 7],
                          x: [-4, 5, -4],
                          opacity: [0.4, 0.7, 0.4],
                        }
                  }
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : { duration: 4.5, ease: "easeInOut", repeat: Infinity }
                  }
                  className="absolute -top-[8px] left-[-10px] md:top-[4px] md:left-[28px]"
                >
                  <Image
                    src="/maxcure/tricure-molecule.png"
                    alt=""
                    width={48}
                    height={48}
                    aria-hidden="true"
                    className="size-[46px] -rotate-[18deg] object-contain blur-[1.2px]"
                  />
                </motion.div>
              </motion.div>

              {/* Foreground main molecule plane */}
              <motion.div
                style={
                  prefersReducedMotion
                    ? undefined
                    : { y: fgY3, rotate: fgRotate3 }
                }
                className="relative z-10"
              >
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          y: [5, -9, 5],
                          rotate: [-4, 4, -4],
                          scale: [1, 1.045, 1],
                        }
                  }
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : { duration: 4.0, ease: "easeInOut", repeat: Infinity }
                  }
                >
                  <Image
                    src="/maxcure/tricure-molecule.png"
                    alt="3D icy blue gas molecule representing tailored gas filtration"
                    width={140}
                    height={140}
                    className="size-[132px] object-contain md:size-[112px]"
                  />
                </motion.div>
              </motion.div>
            </div>
          </article>
        </SectionReveal>
        </div>
      </div>
    </section>
  );
}
