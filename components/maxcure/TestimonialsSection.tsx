"use client";

import { Quote } from "lucide-react";
import { useState } from "react";

import { SectionReveal } from "@/components/maxcure/MaxCureMotion";
import { formatBrandText } from "@/lib/brand";

interface MaxCureTestimonial {
  id: string;
  quote: string;
  author: string;
  designation: string;
}

const MAXCURE_TESTIMONIALS: readonly MaxCureTestimonial[] = [
  {
    id: "dlf-camellias",
    quote:
      "Took a couple of days to fit into the false ceiling, and after that you basically forget it's there. Even during peak smog season the indoor reading stayed under 35 on the worst days.",
    author: "Rohan Malhotra",
    designation: "Homeowner · DLF Camellias, Gurugram",
  },
  {
    id: "shiv-nadar-school",
    quote:
      "We used to crack windows open between periods because classrooms got stuffy, which defeated the point in winter. Since putting these in, the rooms don't get heavy by 2 pm anymore.",
    author: "Meenakshi Iyer",
    designation: "Facilities · Shiv Nadar School",
  },
  {
    id: "taj-hotels",
    quote:
      "Main reason we went with this was aesthetics—we couldn't have floor units sitting around the lounge. It's quiet, runs in the background, and their team shows up on time for filter changes.",
    author: "Vikramaditya Sen",
    designation: "Engineering · Taj Hotels",
  },
  {
    id: "fortis-healthcare",
    quote:
      "Our audit team is strict about paperwork, and O₂Cure actually had the lab reports ready instead of just making claims. Performance in the waiting area has been steady so far.",
    author: "Dr. Nikhil Deshmukh",
    designation: "Operations · Fortis Healthcare",
  },
  {
    id: "wework-india",
    quote:
      "Honestly I was skeptical we'd notice much of a difference, but the conference rooms don't feel suffocating after back-to-back meetings now. Install happened over a weekend without holding up the floor.",
    author: "Aditi Kulkarni",
    designation: "Workplace Ops · WeWork India",
  },
  {
    id: "panchshila-residence",
    quote:
      "My daughter used to wake up congested every time stubble burning started. We got it fitted during renovation and didn't expect miracles, honestly, but through winter she barely needed her inhaler indoors.",
    author: "Sandeep Verma",
    designation: "Homeowner · Panchshila Park, Delhi",
  },
  {
    id: "nair-studio",
    quote:
      "Most clients push back when they hear ducted purifier because they worry about ceiling height. On our own studio it took barely a foot above the soffit, and it handles humid Bengaluru afternoons well too.",
    author: "Priya Nair",
    designation: "Principal Architect · Nair & Co., Bengaluru",
  },
  {
    id: "joshi-dental",
    quote:
      "That typical clinic smell is mostly gone now, which patients actually comment on. Only small gripe is the first scheduling call took an extra day to lock in, though the technician who came was thorough.",
    author: "Dr. Harshvardhan Joshi",
    designation: "Founder · Joshi Dental Clinic, Pune",
  },
  {
    id: "vasant-vihar-home",
    quote:
      "We had three portable purifiers running before this and I was tired of tripping over cords and listening to the fans at night. You genuinely can't hear this one over the AC.",
    author: "Kavita Bansal",
    designation: "Homeowner · Vasant Vihar, Delhi",
  },
  {
    id: "northstar-tech",
    quote:
      "Post-lunch drowsiness was a running joke on our floor until we realised CO₂ was spiking past 1,500 by 3 pm. Bringing filtered outside air in fixed that in the first week itself.",
    author: "Tanmay Chatterjee",
    designation: "Admin Head · Northstar Tech, Noida",
  },
];

function ReviewCard({ item }: { item: MaxCureTestimonial }) {
  return (
    <article className="flex w-[300px] shrink-0 flex-col justify-between rounded-[20px] border border-[#dcecf8] bg-white p-6 shadow-[0_12px_30px_-16px_rgba(37,118,186,0.18)] transition-colors duration-200 hover:border-[#a8d4f2] sm:w-[340px] md:w-[370px] md:p-7">
      <div>
        <Quote aria-hidden="true" className="mb-3 size-5 text-[#1f7cc5]/45" />
        <p className="text-[14.5px] font-normal leading-[1.65] text-[#153954] md:text-[15px]">
          &ldquo;{formatBrandText(item.quote, { inheritColor: true })}&rdquo;
        </p>
      </div>

      <div className="mt-5 border-t border-[#ebf4fb] pt-4">
        <p className="text-[14px] font-bold text-[#153954] md:text-[14.5px]">
          {item.author}
        </p>
        <p className="mt-0.5 text-[12.5px] text-[#52748c]">
          {item.designation}
        </p>
      </div>
    </article>
  );
}

/**
 * Section 11: Simple rotating review cards displaying each client's quote,
 * name, and designation.
 */
export function MaxCureTestimonials() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section
      id="maxcure-testimonials"
      aria-label="Customer testimonials"
      className="relative w-full overflow-hidden bg-white py-[56px] md:py-16 lg:py-20"
    >
      <div className="relative z-10 px-[20px] md:mx-auto md:max-w-[1040px] md:px-6 lg:max-w-[1080px]">
        <SectionReveal className="flex flex-col items-center text-center">
          <h2 className="text-[30px] font-bold leading-[1.14] tracking-[-0.03em] text-[#153954] md:text-[34px] lg:text-[40px]">
            Heard inside{" "}
            <span className="inline-block bg-[#d6f5ff] px-[8px] py-[1px] text-[#153954]">
              real spaces
            </span>
          </h2>


        </SectionReveal>
      </div>

      <SectionReveal delay={0.08} className="mt-8 md:mt-10">
        <div
          className="relative w-full overflow-hidden py-2"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
          }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <div
            className="flex w-max items-stretch motion-reduce:animate-none"
            style={{
              animation: "marquee-left 55s linear infinite",
              animationPlayState: isPaused ? "paused" : "running",
            }}
          >
            <div className="flex shrink-0 items-stretch gap-4 pr-4 md:gap-5 md:pr-5">
              {MAXCURE_TESTIMONIALS.map((item) => (
                <ReviewCard key={item.id} item={item} />
              ))}
            </div>

            <div
              aria-hidden="true"
              className="flex shrink-0 items-stretch gap-4 pr-4 md:gap-5 md:pr-5"
            >
              {MAXCURE_TESTIMONIALS.map((item) => (
                <ReviewCard key={`dup-${item.id}`} item={item} />
              ))}
            </div>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
