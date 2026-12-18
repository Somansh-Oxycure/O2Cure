"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Home,
  Loader2,
  Lock,
  MapPin,
  MessageCircle,
  Search,
  X,
} from "lucide-react";
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";

import { type MaxCureVariant } from "@/components/maxcure/MaxCureHero";
import { PREMIUM_EASE, SectionReveal } from "@/components/maxcure/MaxCureMotion";
import { ALL_CITIES } from "@/features/audit/components/CitySelectDropdown";
import {
  formatZohoPhone,
  sanitizeIndianPhoneInput,
} from "@/features/audit/lib/zohoLead";
import { formatBrandText } from "@/lib/brand";
import { cn } from "@/lib/utils";

type Segment = "b2c" | "b2b";
type SubmitState = "idle" | "submitting" | "success";
type VariantOption = "Help me choose" | "Loop" | "Fresh" | "365";

interface SpaceOption {
  id: string;
  label: string;
  zohoSpaceType: "Residential" | "Commercial" | "Education" | "Healthcare" | "Industrial";
}

interface FieldErrors {
  fullName?: string;
  phone?: string;
  spaceOption?: string;
  city?: string;
  email?: string;
}

const VARIANT_OPTIONS: readonly {
  value: VariantOption;
  subtitle: string;
}[] = [
  { value: "Help me choose", subtitle: "Guided by expert" },
  { value: "Loop", subtitle: "Ducted recirculation" },
  { value: "Fresh", subtitle: "Filtered outdoor air" },
  { value: "365", subtitle: "Purify + heat & cool" },
];

const RESIDENTIAL_SPACES: readonly SpaceOption[] = [
  { id: "apartment", label: "Apartment / Flat", zohoSpaceType: "Residential" },
  { id: "villa", label: "Independent House / Villa", zohoSpaceType: "Residential" },
  { id: "builder-floor", label: "Builder Floor", zohoSpaceType: "Residential" },
  { id: "under-construction", label: "Under Construction", zohoSpaceType: "Residential" },
  { id: "other-residential", label: "Other Residential", zohoSpaceType: "Residential" },
];

const BUSINESS_SPACES: readonly SpaceOption[] = [
  { id: "office", label: "Office / Corporate", zohoSpaceType: "Commercial" },
  { id: "school", label: "School / College", zohoSpaceType: "Education" },
  { id: "cafe", label: "Café / Restaurant", zohoSpaceType: "Commercial" },
  { id: "clinic", label: "Clinic / Hospital", zohoSpaceType: "Healthcare" },
  { id: "hotel", label: "Hotel / Hospitality", zohoSpaceType: "Commercial" },
  { id: "gym", label: "Gym / Studio", zohoSpaceType: "Commercial" },
  { id: "factory", label: "Factory / Warehouse", zohoSpaceType: "Industrial" },
  { id: "other-commercial", label: "Other Commercial", zohoSpaceType: "Commercial" },
];

const SPACE_SIZE_PRESETS = [
  "< 1,200 sq.ft",
  "1,200–2,500",
  "2,500–5,000",
  "5,000+ sq.ft",
] as const;

const AIR_CONCERN_CHIPS = [
  "Smog & PM2.5",
  "Stuffy / High CO₂",
  "Allergies & Dust",
  "Odours & VOCs",
  "Germs & Mould",
] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputBaseClass =
  "h-[54px] w-full rounded-2xl border-[1.5px] border-[#D4E4F1] bg-[#F6FAFD] px-4 text-[16px] text-[#153954] outline-none transition-all duration-200 placeholder:text-[#6B859A]/75 focus:border-brand-green focus:bg-white focus:ring-4 focus:ring-brand-green/12 md:h-[44px] md:rounded-xl md:px-3.5 md:text-[14px]";

const inputErrorClass = "border-red-400 bg-red-50/30";

interface CityComboboxProps {
  id: string;
  value: string;
  onChange: (city: string) => void;
  invalid?: boolean;
}

function BigCityCombobox({ id, value, onChange, invalid }: CityComboboxProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    function handleOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setIsOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => searchInputRef.current?.focus(), 50);
      return () => clearTimeout(timer);
    }
    setQuery("");
  }, [isOpen]);

  const filteredCities = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_CITIES;
    return ALL_CITIES.filter((c) => c.toLowerCase().includes(q));
  }, [query]);

  const hasExactMatch = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_CITIES.some((c) => c.toLowerCase() === q);
  }, [query]);

  const selectCity = (city: string) => {
    onChange(city);
    setIsOpen(false);
    setQuery("");
  };

  const listboxId = `${id}-listbox`;

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        id={id}
        type="button"
        role="combobox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-haspopup="listbox"
        aria-invalid={invalid}
        onClick={() => setIsOpen((prev) => !prev)}
        className={cn(
          inputBaseClass,
          "flex cursor-pointer items-center justify-between text-left",
          isOpen && "border-brand-green bg-white ring-4 ring-brand-green/12",
          invalid && inputErrorClass,
        )}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <MapPin
            aria-hidden
            className={cn(
              "size-4 shrink-0",
              value ? "text-brand-green" : "text-[#6B859A]/75",
            )}
          />
          <span className={cn("truncate", !value && "text-[#6B859A]/75")}>
            {value || "Select city / area"}
          </span>
        </span>

        <span className="flex shrink-0 items-center gap-1">
          {value && (
            <span
              role="button"
              tabIndex={0}
              aria-label="Clear city"
              onClick={(e) => {
                e.stopPropagation();
                onChange("");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  e.stopPropagation();
                  onChange("");
                }
              }}
              className="rounded-full p-1 text-[#52748c] hover:bg-[#EEF5FA] hover:text-[#153954]"
            >
              <X className="size-4" />
            </span>
          )}
          <ChevronDown
            aria-hidden
            className={cn(
              "size-5 text-[#52748c] transition-transform duration-200",
              isOpen && "rotate-180 text-brand-green",
            )}
          />
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id={listboxId}
            role="listbox"
            aria-label="Cities list"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-2xl border border-[#D4E4F1] bg-white p-2.5 shadow-[0_18px_44px_-10px_rgba(21,57,84,0.22)]"
          >
            <div className="relative mb-2">
              <Search
                aria-hidden
                className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#6B859A]"
              />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search city or type custom..."
                className="h-[46px] w-full rounded-xl border border-[#D4E4F1] bg-[#F6FAFD] pl-10 pr-9 text-[16px] text-[#153954] outline-none placeholder:text-[#6B859A]/75 focus:border-brand-green focus:bg-white"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#52748c] hover:text-[#153954]"
                >
                  <X className="size-4" />
                </button>
              )}
            </div>

            <div className="max-h-60 space-y-0.5 overflow-y-auto overscroll-contain pr-1">
              {query.trim().length > 1 && !hasExactMatch && (
                <button
                  type="button"
                  onClick={() => selectCity(query.trim())}
                  className="flex min-h-[44px] w-full items-center gap-2 rounded-xl bg-[#EAF5E4] px-3 py-2 text-left text-[15px] font-medium text-brand-green hover:bg-[#dff0d6]"
                >
                  <MapPin className="size-4 shrink-0" aria-hidden />
                  <span className="truncate">Use &ldquo;{query.trim()}&rdquo;</span>
                </button>
              )}

              {filteredCities.length === 0 && query.trim().length <= 1 ? (
                <p className="py-6 text-center text-[14px] text-[#52748c]">
                  No cities found
                </p>
              ) : (
                filteredCities.map((cityItem) => {
                  const selected = value.toLowerCase() === cityItem.toLowerCase();
                  return (
                    <button
                      key={cityItem}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => selectCity(cityItem)}
                      className={cn(
                        "flex min-h-[44px] w-full items-center justify-between rounded-xl px-3 py-2 text-left text-[15px] transition-colors",
                        selected
                          ? "bg-[#EAF5E4] font-semibold text-brand-green"
                          : "text-[#153954] hover:bg-[#F1F6FA]",
                      )}
                    >
                      <span className="truncate">{cityItem}</span>
                      {selected && (
                        <Check className="size-4 shrink-0 text-brand-green" aria-hidden />
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export interface ConfigureFormProps {
  syncedVariant?: MaxCureVariant;
}

/**
 * Section 13: O2Cure-standard Consultation Lead Form for MAXCure,
 * engineered for effortless mobile & desktop interaction and wired to Zoho CRM.
 */
export function ConfigureForm({ syncedVariant }: ConfigureFormProps) {
  const uid = useId();
  const prefersReducedMotion = useReducedMotion();

  const [segment, setSegment] = useState<Segment>("b2c");
  const [variant, setVariant] = useState<VariantOption>(
    syncedVariant ?? "Help me choose",
  );
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [spaceOption, setSpaceOption] = useState("");
  const [city, setCity] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [spaceSize, setSpaceSize] = useState("");
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>([]);
  const [notes, setNotes] = useState("");

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState("");

  useEffect(() => {
    if (syncedVariant) {
      setVariant(syncedVariant);
    }
  }, [syncedVariant]);

  const spaceChoices = segment === "b2b" ? BUSINESS_SPACES : RESIDENTIAL_SPACES;

  const handleSegmentChange = (next: Segment) => {
    setSegment(next);
    setSpaceOption("");
    setErrors((prev) => ({
      ...prev,
      spaceOption: undefined,
      email: undefined,
    }));
    setSubmitError(null);
  };

  const toggleConcern = (concern: string) => {
    setSelectedConcerns((prev) =>
      prev.includes(concern)
        ? prev.filter((item) => item !== concern)
        : [...prev, concern],
    );
  };

  const scrollToFirstError = (nextErrors: FieldErrors) => {
    const order: (keyof FieldErrors)[] = [
      "fullName",
      "phone",
      "spaceOption",
      "city",
      "email",
    ];
    const firstKey = order.find((k) => Boolean(nextErrors[k]));
    if (!firstKey || typeof document === "undefined") return;
    const el = document.getElementById(`${uid}-${firstKey}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.focus();
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = fullName.trim();
    const nationalDigits = sanitizeIndianPhoneInput(phone);
    const trimmedEmail = email.trim();
    const trimmedCity = city.trim();
    const selectedSpace = spaceChoices.find((s) => s.id === spaceOption);

    const nextErrors: FieldErrors = {};

    if (trimmedName.length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (nationalDigits.length !== 10) {
      nextErrors.phone = "Please enter a valid 10-digit mobile number.";
    }
    if (!selectedSpace) {
      nextErrors.spaceOption = "Choose your space type.";
    }
    if (!trimmedCity) {
      nextErrors.city = "Add your city so we send the nearest engineer.";
    }
    if (segment === "b2b" && !trimmedEmail) {
      nextErrors.email = "Please enter your work email address.";
    } else if (trimmedEmail && !EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    setErrors(nextErrors);
    setSubmitError(null);

    if (Object.keys(nextErrors).length > 0) {
      scrollToFirstError(nextErrors);
      return;
    }

    if (!selectedSpace) return;

    setSubmitState("submitting");

    const params =
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search)
        : null;
    const gclid = params?.get("gclid") ?? "";
    const utmParts = [
      params?.get("utm_source") ? `utm_source=${params.get("utm_source")}` : null,
      params?.get("utm_campaign") ? `utm_campaign=${params.get("utm_campaign")}` : null,
      params?.get("utm_content") ? `utm_content=${params.get("utm_content")}` : null,
    ].filter(Boolean);

    const descriptionParts = [
      `MAXCure consultation enquiry — Variant: ${variant}`,
      `Space type: ${selectedSpace.label}`,
      spaceSize.trim() ? `Space size: ${spaceSize.trim()}` : null,
      selectedConcerns.length > 0
        ? `Concerns: ${selectedConcerns.join(", ")}`
        : null,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
      utmParts.length > 0 ? `UTM: ${utmParts.join(" | ")}` : null,
    ].filter(Boolean);

    try {
      const response = await fetch("/api/airaudit-lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: trimmedName,
          phone: formatZohoPhone(nationalDigits),
          email: trimmedEmail || undefined,
          company: segment === "b2b" ? company.trim() || undefined : undefined,
          environment: selectedSpace.label,
          spaceType: selectedSpace.zohoSpaceType,
          city: trimmedCity,
          clientType: segment,
          primaryAirConcern:
            selectedConcerns.length > 0 ? selectedConcerns.join(", ") : undefined,
          leadSource: "MAXCure Landing Page (/maxcure)",
          pagePath: "/maxcure",
          problemDescription: descriptionParts.join(" | "),
          gclid,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || data.success === false) {
        setSubmitState("idle");
        setSubmitError(
          typeof data.error === "string" && data.error
            ? data.error
            : "Something went wrong. Please try again.",
        );
        return;
      }

      if (typeof window !== "undefined") {
        const gtmWindow = window as unknown as { dataLayer?: unknown[] };
        gtmWindow.dataLayer = gtmWindow.dataLayer || [];
        gtmWindow.dataLayer.push({
          event: "maxcure_form_submitted",
          segment,
          variant,
          spaceType: selectedSpace.label,
          city: trimmedCity,
        });
      }

      setSubmittedName(trimmedName);
      setSubmitState("success");
    } catch {
      setSubmitState("idle");
      setSubmitError(
        "Unable to submit right now. Please check your connection and try again.",
      );
    }
  };

  const handleReset = () => {
    setSegment("b2c");
    setVariant("Help me choose");
    setFullName("");
    setPhone("");
    setSpaceOption("");
    setCity("");
    setEmail("");
    setCompany("");
    setSpaceSize("");
    setSelectedConcerns([]);
    setNotes("");
    setErrors({});
    setSubmitError(null);
    setSubmitState("idle");
  };

  const selectedVariantInfo = VARIANT_OPTIONS.find(
    (item) => item.value === variant,
  );
  const selectedSpaceLabel = spaceChoices.find(
    (s) => s.id === spaceOption,
  )?.label;

  return (
    <section
      id="configure-maxcure"
      aria-label="Configure your MAXCure"
      className="w-full scroll-mt-[84px] px-4 py-16 md:px-6 md:py-16 lg:py-20"
      style={{
        backgroundImage:
          "linear-gradient(115.8deg, #f7fbff 0%, #eaf6ff 71.43%)",
      }}
    >
      <div className="w-full md:mx-auto md:grid md:max-w-[1040px] md:grid-cols-12 md:items-start md:gap-10 lg:max-w-[1080px] lg:gap-12">
        <SectionReveal className="md:col-span-5 md:sticky md:top-[96px] md:text-left">
          <p className="text-[11px] font-semibold uppercase leading-[1.5] tracking-[0.12em] text-[#2B6CB0] md:text-[11.5px]">
            TAILORED TO YOUR SPACE
          </p>
          <h2 className="mt-2.5 text-[32px] font-bold leading-[1.1] tracking-[-0.03em] text-[#153954] md:mt-2.5 md:text-[34px] md:leading-[1.1] lg:text-[40px]">
            Book a free
            <span className="block">consultation.</span>
          </h2>
          <p className="mt-3 text-[15px] font-normal leading-[1.6] text-[#52748c] md:mx-0 md:max-w-[400px] md:text-[15px]">
            {formatBrandText(
              "A certified O₂Cure air quality engineer will reach out within 24 hours — free, zero obligation.",
            )}
          </p>

          {/* Desktop-only live configuration summary & engineering promise */}
          <div className="hidden md:mt-7 md:flex md:flex-col md:gap-5">
            <div className="rounded-2xl border border-white/90 bg-white/80 p-5 shadow-[0_14px_34px_-18px_rgba(21,57,84,0.16)] backdrop-blur-md">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#0879bd]">
                YOUR CONFIGURATION
              </p>
              <div className="mt-2 flex items-baseline justify-between gap-3">
                <p className="text-[18px] font-bold tracking-[-0.02em] text-[#153954]">
                  {variant === "Help me choose"
                    ? "Expert-guided selection"
                    : `MAXCure ${variant}`}
                </p>
                {selectedVariantInfo && (
                  <span className="text-[12px] font-medium text-[#52748c]">
                    {selectedVariantInfo.subtitle}
                  </span>
                )}
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                <span className="inline-flex items-center rounded-full bg-[#e6f3fc] px-3 py-1 text-[11.5px] font-semibold text-[#0879bd]">
                  {segment === "b2b" ? "Business" : "Residential"}
                </span>
                {selectedSpaceLabel && (
                  <span className="inline-flex items-center rounded-full bg-[#f1f6fa] px-3 py-1 text-[11.5px] font-medium text-[#153954]">
                    {selectedSpaceLabel}
                  </span>
                )}
                {city && (
                  <span className="inline-flex items-center rounded-full bg-[#f1f6fa] px-3 py-1 text-[11.5px] font-medium text-[#153954]">
                    {city}
                  </span>
                )}
                {spaceSize && (
                  <span className="inline-flex items-center rounded-full bg-[#EAF5E4] px-3 py-1 text-[11.5px] font-semibold text-brand-green">
                    {spaceSize}
                  </span>
                )}
              </div>
            </div>

            <ul className="flex flex-col gap-3 text-[13.5px] leading-[1.45] text-[#334e68]">
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#EAF5E4] text-brand-green">
                  <Check className="size-3 stroke-[2.75]" aria-hidden />
                </span>
                <span>Free engineering site assessment &amp; custom sizing</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#EAF5E4] text-brand-green">
                  <Check className="size-3 stroke-[2.75]" aria-hidden />
                </span>
                <span>
                  {formatBrandText(
                    "Direct callback from a certified O₂Cure engineer within 24 hours",
                  )}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#EAF5E4] text-brand-green">
                  <Check className="size-3 stroke-[2.75]" aria-hidden />
                </span>
                <span>500+ spaces · 25+ cities · Indoor AQI under 50</span>
              </li>
            </ul>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.08} className="md:col-span-7">
          <div className="mt-6 rounded-[28px] border border-[#d6e9f7] bg-white p-6 shadow-[0_24px_60px_-24px_rgba(21,57,84,0.18),0_2px_8px_rgba(0,0,0,0.04)] md:mt-0 md:rounded-[24px] md:border-white/90 md:bg-white/95 md:p-7 md:shadow-[0_22px_54px_-22px_rgba(21,57,84,0.18)] md:backdrop-blur-md lg:p-8">
            <AnimatePresence mode="wait">
              {submitState === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.4,
                    ease: PREMIUM_EASE,
                  }}
                  className="flex flex-col items-center py-6 text-center"
                >
                  <div className="flex size-16 items-center justify-center rounded-full bg-[#EAF5E4]">
                    <CheckCircle2
                      aria-hidden="true"
                      className="size-9 text-brand-green"
                    />
                  </div>
                  <h3 className="mt-4 text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-[#153954]">
                    Consultation requested
                  </h3>
                  <p className="mt-2.5 max-w-[300px] text-[15px] font-normal leading-[1.6] text-[#52748c] md:max-w-[420px]">
                    {formatBrandText(
                      `Thank you, ${submittedName}. A certified O₂Cure air quality engineer will reach out within 24 hours.`,
                    )}
                  </p>

                  <a
                    href="https://wa.me/918010111177"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-[15px] font-bold text-white shadow-sm transition-colors hover:bg-[#1ebe5b] md:max-w-[340px]"
                  >
                    <MessageCircle className="size-5" aria-hidden />
                    <span>Chat on WhatsApp now</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-3 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full px-5 py-2 text-[14px] font-semibold text-[#52748c] transition-colors hover:bg-[#F1F6FA] hover:text-[#153954]"
                  >
                    Send another request
                  </button>
                </motion.div>
              ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                noValidate
                initial={false}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col gap-5 md:gap-4"
              >
                {/* Segment Toggle */}
                <div>
                  <div
                    role="radiogroup"
                    aria-label="Space category"
                    className="grid grid-cols-2 gap-1.5 rounded-2xl bg-[#EEF5FA] p-1.5 md:rounded-xl md:p-1"
                  >
                    {(
                      [
                        { id: "b2c", label: "Residential", Icon: Home },
                        { id: "b2b", label: "Business", Icon: Building2 },
                      ] as const
                    ).map(({ id, label, Icon }) => {
                      const active = segment === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => handleSegmentChange(id)}
                          className={cn(
                            "flex min-h-[50px] cursor-pointer items-center justify-center gap-2 rounded-xl border text-[14px] font-semibold transition-all duration-200 md:min-h-[40px] md:rounded-lg md:text-[13px]",
                            active
                              ? "border-brand-green/35 bg-white text-brand-green shadow-sm"
                              : "border-transparent text-[#52748c] hover:text-[#153954]",
                          )}
                        >
                          <Icon className="size-4 shrink-0" aria-hidden />
                          <span>{label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Variant Selector (2x2 mobile, 4-col row on desktop) */}
                <div>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="block text-[13.5px] font-semibold text-[#153954] md:text-[12.5px]">
                      Preferred MAXCure Variant
                    </span>
                    {syncedVariant && variant === syncedVariant && (
                      <span className="rounded-full bg-[#dff1fd] px-2 py-0.5 text-[10px] font-medium text-[#0879bd]">
                        Synced from your selection
                      </span>
                    )}
                  </div>
                  <div
                    role="radiogroup"
                    aria-label="Preferred MAXCure Variant"
                    className="grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-2"
                  >
                    {VARIANT_OPTIONS.map((item) => {
                      const selected = variant === item.value;
                      return (
                        <button
                          key={item.value}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => setVariant(item.value)}
                          className={cn(
                            "relative flex min-h-[68px] cursor-pointer flex-col justify-center rounded-2xl border-[1.5px] px-3.5 py-3 text-left transition-all duration-200 md:min-h-[58px] md:rounded-xl md:px-2.5 md:py-2",
                            selected
                              ? "border-brand-green bg-[#EAF5E4]/65 shadow-[0_6px_18px_-8px_rgba(58,125,42,0.35)]"
                              : "border-[#D4E4F1] bg-[#F6FAFD] hover:border-[#9ec3de] hover:bg-white",
                          )}
                        >
                          <div className="flex items-center justify-between gap-1.5">
                            <span
                              className={cn(
                                "text-[14px] font-bold leading-tight md:text-[12.5px]",
                                selected ? "text-brand-green" : "text-[#153954]",
                              )}
                            >
                              {item.value}
                            </span>
                            {selected && (
                              <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-green text-white md:size-4">
                                <Check className="size-3" aria-hidden />
                              </span>
                            )}
                          </div>
                          <span className="mt-1 text-[12px] leading-tight text-[#52748c] md:text-[10.5px]">
                            {item.subtitle}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Core contact & space fields (2-col on desktop) */}
                <div className="flex flex-col gap-5 md:grid md:grid-cols-2 md:gap-3.5">
                  {/* Full Name */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor={`${uid}-fullName`}
                      className="text-[13.5px] font-semibold text-[#153954] md:text-[12.5px]"
                    >
                      Full Name <span className="text-brand-green">*</span>
                    </label>
                    <input
                      id={`${uid}-fullName`}
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) {
                          setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }
                      }}
                      placeholder="e.g. Rahul Sharma"
                      aria-invalid={!!errors.fullName}
                      className={cn(inputBaseClass, errors.fullName && inputErrorClass)}
                    />
                    {errors.fullName && (
                      <p role="alert" className="pl-1 text-[13px] font-medium text-red-600">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor={`${uid}-phone`}
                      className="text-[13.5px] font-semibold text-[#153954] md:text-[12.5px]"
                    >
                      Phone Number <span className="text-brand-green">*</span>
                    </label>
                    <div className="relative">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-4 top-1/2 flex -translate-y-1/2 select-none items-center gap-2 text-[15px] font-semibold text-[#153954]/80 md:left-3.5 md:text-[13.5px]"
                      >
                        <span>+91</span>
                        <span className="h-5 w-px bg-[#C7D9E7]" />
                      </span>
                      <input
                        id={`${uid}-phone`}
                        name="phone"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel-national"
                        required
                        value={phone}
                        onChange={(e) => {
                          setPhone(sanitizeIndianPhoneInput(e.target.value));
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        placeholder="98765 43210"
                        aria-invalid={!!errors.phone}
                        className={cn(
                          inputBaseClass,
                          "pl-[4.25rem] md:pl-[3.8rem]",
                          errors.phone && inputErrorClass,
                        )}
                      />
                    </div>
                    {errors.phone && (
                      <p role="alert" className="pl-1 text-[13px] font-medium text-red-600">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Space Type */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor={`${uid}-spaceOption`}
                      className="text-[13.5px] font-semibold text-[#153954] md:text-[12.5px]"
                    >
                      Space Type <span className="text-brand-green">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id={`${uid}-spaceOption`}
                        name="spaceOption"
                        value={spaceOption}
                        onChange={(e) => {
                          setSpaceOption(e.target.value);
                          if (errors.spaceOption) {
                            setErrors((prev) => ({ ...prev, spaceOption: undefined }));
                          }
                        }}
                        aria-invalid={!!errors.spaceOption}
                        className={cn(
                          inputBaseClass,
                          "cursor-pointer appearance-none pr-11 md:pr-9",
                          !spaceOption && "text-[#6B859A]/75",
                          errors.spaceOption && inputErrorClass,
                        )}
                      >
                        <option value="">Select space type</option>
                        {spaceChoices.map((opt) => (
                          <option key={opt.id} value={opt.id} className="text-[#153954]">
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        aria-hidden="true"
                        className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-[#52748c] md:right-3 md:size-4"
                      />
                    </div>
                    {errors.spaceOption && (
                      <p role="alert" className="pl-1 text-[13px] font-medium text-red-600">
                        {errors.spaceOption}
                      </p>
                    )}
                  </div>

                  {/* City / Area */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor={`${uid}-city`}
                      className="text-[13.5px] font-semibold text-[#153954] md:text-[12.5px]"
                    >
                      City / Area <span className="text-brand-green">*</span>
                    </label>
                    <BigCityCombobox
                      id={`${uid}-city`}
                      value={city}
                      invalid={!!errors.city}
                      onChange={(nextCity) => {
                        setCity(nextCity);
                        if (errors.city) {
                          setErrors((prev) => ({ ...prev, city: undefined }));
                        }
                      }}
                    />
                    {errors.city && (
                      <p role="alert" className="pl-1 text-[13px] font-medium text-red-600">
                        {errors.city}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div
                    className={cn(
                      "flex flex-col gap-1.5",
                      segment === "b2c" && "md:col-span-2",
                    )}
                  >
                    <label
                      htmlFor={`${uid}-email`}
                      className="text-[13.5px] font-semibold text-[#153954] md:text-[12.5px]"
                    >
                      {segment === "b2b" ? (
                        <>
                          Work Email <span className="text-brand-green">*</span>
                        </>
                      ) : (
                        <>
                          Email Address{" "}
                          <span className="font-normal text-[#6B859A]">(Optional)</span>
                        </>
                      )}
                    </label>
                    <input
                      id={`${uid}-email`}
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      required={segment === "b2b"}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      placeholder={
                        segment === "b2b" ? "name@company.com" : "e.g. rahul@example.com"
                      }
                      aria-invalid={!!errors.email}
                      className={cn(inputBaseClass, errors.email && inputErrorClass)}
                    />
                    {errors.email && (
                      <p role="alert" className="pl-1 text-[13px] font-medium text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Organisation Name (Business only) */}
                  {segment === "b2b" && (
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor={`${uid}-company`}
                        className="text-[13.5px] font-semibold text-[#153954] md:text-[12.5px]"
                      >
                        Organisation Name{" "}
                        <span className="font-normal text-[#6B859A]">(Optional)</span>
                      </label>
                      <input
                        id={`${uid}-company`}
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Company, school, or clinic name"
                        className={inputBaseClass}
                      />
                    </div>
                  )}
                </div>

                {/* Approx. Space Size */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor={`${uid}-spaceSize`}
                    className="text-[13.5px] font-semibold text-[#153954] md:text-[12.5px]"
                  >
                    Approx. Space Size{" "}
                    <span className="font-normal text-[#6B859A]">(Optional)</span>
                  </label>
                  <div className="flex flex-col gap-2 md:grid md:grid-cols-[1fr_170px] md:items-center md:gap-2.5">
                    <div className="flex flex-wrap gap-2 md:gap-1.5">
                      {SPACE_SIZE_PRESETS.map((preset) => {
                        const active = spaceSize === preset;
                        return (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setSpaceSize(active ? "" : preset)}
                            className={cn(
                              "min-h-[38px] cursor-pointer rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition-all duration-200 md:min-h-[32px] md:px-2.5 md:py-1 md:text-[12px]",
                              active
                                ? "border-brand-green bg-[#EAF5E4] text-brand-green"
                                : "border-[#D4E4F1] bg-[#F6FAFD] text-[#45667d] hover:border-[#9ec3de] hover:text-[#153954]",
                            )}
                          >
                            {preset}
                          </button>
                        );
                      })}
                    </div>
                    <input
                      id={`${uid}-spaceSize`}
                      name="spaceSize"
                      type="text"
                      value={spaceSize}
                      onChange={(e) => setSpaceSize(e.target.value)}
                      placeholder="Or enter approx. sq. ft."
                      className={inputBaseClass}
                    />
                  </div>
                </div>

                {/* Air Quality Concerns & Notes */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor={`${uid}-notes`}
                    className="text-[13.5px] font-semibold text-[#153954] md:text-[12.5px]"
                  >
                    Air Quality Concerns{" "}
                    <span className="font-normal text-[#6B859A]">(Optional)</span>
                  </label>
                  <div className="flex flex-wrap gap-2 md:gap-1.5">
                    {AIR_CONCERN_CHIPS.map((concern) => {
                      const active = selectedConcerns.includes(concern);
                      return (
                        <button
                          key={concern}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleConcern(concern)}
                          className={cn(
                            "min-h-[38px] cursor-pointer rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition-all duration-200 md:min-h-[32px] md:px-2.5 md:py-1 md:text-[12px]",
                            active
                              ? "border-brand-green bg-[#EAF5E4] text-brand-green"
                              : "border-[#D4E4F1] bg-[#F6FAFD] text-[#45667d] hover:border-[#9ec3de] hover:text-[#153954]",
                          )}
                        >
                          {concern}
                        </button>
                      );
                    })}
                  </div>
                  <textarea
                    id={`${uid}-notes`}
                    name="notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tell us anything specific about your space..."
                    className="min-h-[96px] w-full resize-y rounded-2xl border-[1.5px] border-[#D4E4F1] bg-[#F6FAFD] p-4 text-[16px] leading-[1.55] text-[#153954] outline-none transition-all duration-200 placeholder:text-[#6B859A]/75 focus:border-brand-green focus:bg-white focus:ring-4 focus:ring-brand-green/12 md:min-h-[68px] md:rounded-xl md:p-3 md:text-[14px]"
                  />
                </div>

                {submitError && (
                  <p
                    role="alert"
                    className="rounded-2xl border border-red-200 bg-red-50/90 px-4 py-3 text-center text-[14px] font-medium text-red-700"
                  >
                    {submitError}
                  </p>
                )}

                {/* Single Primary O2Cure Brand Green CTA */}
                <button
                  type="submit"
                  disabled={submitState === "submitting"}
                  className="group relative mt-1 inline-flex h-[56px] w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-brand-green px-6 text-[15.5px] font-bold text-white shadow-[0_14px_28px_-12px_rgba(58,125,42,0.75)] transition-colors duration-300 hover:bg-brand-green-hover active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-65 md:h-[48px] md:text-[14.5px]"
                >
                  {submitState !== "submitting" && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-1000 group-hover:translate-x-full"
                    />
                  )}
                  {submitState === "submitting" ? (
                    <>
                      <Loader2
                        aria-hidden="true"
                        className="relative size-5 animate-spin"
                      />
                      <span className="relative">Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span className="relative">
                        {segment === "b2b"
                          ? "Request Engineering Consultation"
                          : "Request Free Consultation"}
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className="relative size-5 transition-transform duration-300 group-hover:translate-x-0.5"
                      />
                    </>
                  )}
                </button>

                <div className="flex flex-col items-center gap-2 pt-1 text-center">
                  <p className="flex items-center justify-center gap-1.5 text-[12px] text-[#52748c]">
                    <Lock className="size-3.5 shrink-0 text-brand-green" aria-hidden />
                    <span>
                      Your details are secure &amp; never shared. 24-hour response
                      guaranteed.
                    </span>
                  </p>
                  <p className="text-[12px] font-semibold text-[#153954]/80 md:hidden">
                    500+ spaces · 25+ cities · Indoor AQI under 50
                  </p>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
