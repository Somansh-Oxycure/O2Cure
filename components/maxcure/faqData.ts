import { ALL_FAQ_ITEMS } from "@/features/faq/content";

export type MaxCureFaqGroup = "maxcure" | "science" | "spaces";

export interface MaxCureFaqItem {
  id: string;
  question: string;
  answer: string;
  group: MaxCureFaqGroup;
  badge?: string;
  fromMainFaq?: boolean;
}

export interface MaxCureFaqTab {
  id: "all" | MaxCureFaqGroup;
  label: string;
}

export const MAXCURE_FAQ_TABS: readonly MaxCureFaqTab[] = [
  { id: "all", label: "All" },
  { id: "maxcure", label: "MAXCure" },
  { id: "science", label: "Science & Safety" },
  { id: "spaces", label: "Spaces & Care" },
];

const MAXCURE_CORE_FAQS: readonly MaxCureFaqItem[] = [
  {
    id: "mc-what-is-maxcure",
    question: "What is MAXCure?",
    answer:
      "MAXCure is a whole-space air purification system by O₂Cure. It combines 500 mm of multi-stage filtration, a True H13 HEPA stage, and TriCure™ technology with PHI-Cell® to purify air across homes, offices, cafés, and schools.",
    group: "maxcure",
    badge: "Whole-Space System",
  },
  {
    id: "mc-which-variant",
    question: "Which MAXCure variant is right for me?",
    answer:
      "MAXCure Loop purifies and recirculates indoor air through ducts—ideal for new builds or existing ducted spaces. MAXCure Fresh filters outdoor air to bring fresh, low-CO₂ air indoors. MAXCure 365 adds integrated heating and cooling for year-round comfort.",
    group: "maxcure",
    badge: "Loop · Fresh · 365",
  },
  {
    id: "mc-aqi-monitor",
    question: "Is an air quality monitor included?",
    answer:
      "Yes. Every MAXCure installation includes a 24/7 AQI monitor that displays indoor and outdoor air quality in real time, along with 12 months of maintenance and 24-hour customer support.",
    group: "maxcure",
    badge: "24/7 Live AQI",
  },
  {
    id: "mc-installation",
    question: "How is MAXCure installed?",
    answer:
      "MAXCure is built for ductable, integrated installation with a precision wall or ceiling opening instead of taking up floor space. After a free site air audit, our engineers size and install the system within 10 days of your order.",
    group: "maxcure",
    badge: "10-Day Install",
  },
  {
    id: "mc-filter-replacement",
    question: "How often do filters need replacing?",
    answer:
      "With 500 mm of combined filtration depth—far deeper than typical 40–90 mm portable purifiers—MAXCure captures more pollutants and lasts longer between filter changes. Intervals vary with local AQI and usage, and O₂Cure proactively schedules replacements before they are due.",
    group: "maxcure",
    badge: "500 mm Depth",
  },
];

function pickMainSiteFaq(
  id: string,
  group: MaxCureFaqGroup,
  badge?: string,
): MaxCureFaqItem {
  const found = ALL_FAQ_ITEMS.find((item) => item.id === id);
  if (!found) {
    throw new Error(`Missing main-site FAQ item for MAXCure FAQ: ${id}`);
  }

  return {
    id: found.id,
    question: found.question,
    answer: found.answer,
    group,
    badge: badge ?? found.badge,
    fromMainFaq: true,
  };
}

const MAIN_SITE_CURATED_FAQS: readonly MaxCureFaqItem[] = [
  pickMainSiteFaq("tc-phi-cell", "science", "NASA-Derived"),
  pickMainSiteFaq("tc-hepa-vs-tricure", "science", "HEPA H13 · UV-C · VOC"),
  pickMainSiteFaq("hsc-ozone-safety", "science", "Zero Ozone Certified"),
  pickMainSiteFaq("res-babies-pets", "spaces", "Zero Ozone · Medical-Grade"),
  pickMainSiteFaq("com-hvac-integration", "spaces", "HVAC / AHU Compatible"),
  pickMainSiteFaq("im-lifespan", "spaces", "10-Year Design Life"),
];

export const MAXCURE_FAQ_ITEMS: readonly MaxCureFaqItem[] = [
  ...MAXCURE_CORE_FAQS,
  ...MAIN_SITE_CURATED_FAQS,
];
