"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  ShieldCheck,
  Award,
  CheckCircle2,
  Camera,
} from "lucide-react";
import { INSTAGRAM_URL, InstagramIcon } from "@/components/InstagramIcon";

export type WorkCategory =
  | "All Work"
  | "Facials & Aesthetics"
  | "Bridal, Make-Up & Brows"
  | "Hair Styling"
  | "Laser & Waxing"
  | "PRP Therapy"
  | "Henna & Nails";

export interface WorkItem {
  id: string;
  title: string;
  category: Exclude<WorkCategory, "All Work">;
  src: string;
  alt: string;
  description: string;
  serviceHref: string;
  serviceLabel: string;
  objectPosition?: "top" | "center";
  contain?: boolean;
}

const categories: WorkCategory[] = [
  "All Work",
  "Facials & Aesthetics",
  "Bridal, Make-Up & Brows",
  "Hair Styling",
  "Laser & Waxing",
  "PRP Therapy",
  "Henna & Nails",
];

const workItems: WorkItem[] = [
  {
    id: "bridal-makeup",
    title: "Bespoke Bridal & Occasion Make-Up",
    category: "Bridal, Make-Up & Brows",
    src: "/images/work/bridal-occasion-makeup.jpg",
    alt: "Fami specialist applying bespoke occasion and bridal make-up in the salon studio",
    description:
      "Flawless complexion blending, soft-glam artistry, and tailored colour matching for weddings and special events.",
    serviceHref: "/services/massages-makeup",
    serviceLabel: "Make-Up & Bridal",
    objectPosition: "top",
  },
  {
    id: "hydra-facial-ultrasound",
    title: "Hydra Facial & Ultrasonic Infusion",
    category: "Facials & Aesthetics",
    src: "/images/work/hydra-facial-ultrasound.jpg",
    alt: "Specialist performing ultrasonic hydra facial skin rejuvenation treatment",
    description:
      "Deep-pore exfoliation paired with ultrasonic serum infusion to boost radiance, elasticity, and deep hydration.",
    serviceHref: "/services/microdermabrasion-hydrafacial",
    serviceLabel: "Hydra Facial",
    objectPosition: "top",
  },
  {
    id: "led-light-therapy",
    title: "LED Phototherapy Skin Rejuvenation",
    category: "Facials & Aesthetics",
    src: "/images/work/led-light-therapy-facial.jpg",
    alt: "Client relaxing under clinical red LED light therapy dome with salon specialist",
    description:
      "Targeted medical-grade LED light wavelengths to calm inflammation, stimulate collagen, and restore skin glow.",
    serviceHref: "/services/facials",
    serviceLabel: "Facials & Skin Care",
    objectPosition: "top",
  },
  {
    id: "organic-henna-nails",
    title: "100% Organic Henna & French Nails",
    category: "Henna & Nails",
    src: "/images/work/organic-henna-french-nails.jpg",
    alt: "Intricate organic mehndi henna artistry paired with classic French manicure nails",
    description:
      "Hand-piped organic bridal & festival mehndi designs paired with crisp, glossy French tip manicures.",
    serviceHref: "/services/henna",
    serviceLabel: "Henna Artistry",
    objectPosition: "center",
    contain: true,
  },
  {
    id: "eyebrow-styling",
    title: "Precision Eyebrow Shaping & Definition",
    category: "Bridal, Make-Up & Brows",
    src: "/images/work/precision-eyebrow-styling.jpg",
    alt: "Fami specialist carefully shaping and tinting client eyebrows",
    description:
      "Tailored brow mapping, delicate shaping, and rich tinting designed to frame and flatter your natural features.",
    serviceHref: "/services/eyelash-extensions",
    serviceLabel: "Lashes & Brows",
    objectPosition: "top",
  },
  {
    id: "hair-styling-action",
    title: "Precision Hair Styling & Sleek Finish",
    category: "Hair Styling",
    src: "/images/fami-salon-action.jpg",
    alt: "Two Fami stylists smoothing and styling a client's highlighted hair",
    description:
      "Silky blowouts, thermal straightening, balayage care, and bespoke styling tailored to your hair texture.",
    serviceHref: "/services/hair",
    serviceLabel: "Hair Services",
    objectPosition: "top",
  },
  {
    id: "laser-hair-removal",
    title: "Clinical Laser Hair Removal",
    category: "Laser & Waxing",
    src: "/images/work/laser-hair-removal-session.jpg",
    alt: "Specialist and client wearing protective eyewear during arm laser hair removal",
    description:
      "Safe, comfortable laser treatments with full eye protection and clinical protocols for lasting smoothness.",
    serviceHref: "/services/laser-hair-removal",
    serviceLabel: "Laser Hair Removal",
    objectPosition: "top",
  },
  {
    id: "prp-therapy",
    title: "PRP Hair & Skin Restoration Therapy",
    category: "PRP Therapy",
    src: "/images/work/prp-clinical-therapy.jpg",
    alt: "Clinical specialist preparing sterile platelet-rich plasma therapy",
    description:
      "Sterile, practitioner-led platelet-rich plasma protocols supporting natural hair density and vampire facial renewal.",
    serviceHref: "/services/microneedling-prp",
    serviceLabel: "Microneedling & PRP",
    objectPosition: "top",
  },
  {
    id: "steam-hydra-facial",
    title: "Deep-Cleanse Steam & Hydra Facial",
    category: "Facials & Aesthetics",
    src: "/images/work/steam-hydra-facial.jpg",
    alt: "Specialist performing steam-assisted hydra facial inside private treatment room",
    description:
      "Warm ozone facial steaming combined with gentle clinical extraction and nourishing skin therapy.",
    serviceHref: "/services/microdermabrasion-hydrafacial",
    serviceLabel: "Hydra Facial",
    objectPosition: "top",
  },
  {
    id: "facial-massage",
    title: "Rejuvenating Facial & Lymphatic Massage",
    category: "Facials & Aesthetics",
    src: "/images/work/rejuvenating-facial-massage.jpg",
    alt: "Specialist performing soothing facial sculpting massage with active serum",
    description:
      "Restorative lifting massage techniques using sterile gloves and active botanical serums for instant freshness.",
    serviceHref: "/services/facials",
    serviceLabel: "Facials & Skin Care",
    objectPosition: "top",
  },
  {
    id: "diode-laser-arm",
    title: "Targeted Arm & Body Laser Care",
    category: "Laser & Waxing",
    src: "/images/work/diode-laser-treatment.jpg",
    alt: "Practitioner performing targeted laser hair reduction on a client's forearm",
    description:
      "Precision laser passes calibrated to your skin tone for gentle, consistent hair reduction across body areas.",
    serviceHref: "/services/laser-hair-removal",
    serviceLabel: "Laser Hair Removal",
    objectPosition: "top",
  },
  {
    id: "warm-wax-application",
    title: "Hygienic Warm Wax Application",
    category: "Laser & Waxing",
    src: "/images/work/warm-wax-application.jpg",
    alt: "Specialist gently applying warm wax with a clean wooden spatula",
    description:
      "Single-use spatulas and soothing professional wax formulas for gentle hair removal on sensitive skin.",
    serviceHref: "/services/threading-waxing",
    serviceLabel: "Threading & Waxing",
    objectPosition: "top",
  },
  {
    id: "spa-facial-cleanse",
    title: "Calming Spa Facial Cleanse",
    category: "Facials & Aesthetics",
    src: "/images/work/spa-facial-cleanse.jpg",
    alt: "Therapist gently cleansing client skin with soft facial sponges",
    description:
      "A tranquil multi-step cleanse to purify pores, balance hydration, and prep skin for targeted treatments.",
    serviceHref: "/services/facials",
    serviceLabel: "Facials & Skin Care",
    objectPosition: "top",
  },
  {
    id: "smooth-strip-waxing",
    title: "Silky Smooth Strip Waxing",
    category: "Laser & Waxing",
    src: "/images/work/smooth-strip-waxing.jpg",
    alt: "Specialist performing smooth strip waxing on client forearm with protective gloves",
    description:
      "Crisp, fast, and thorough strip waxing leaving skin soft, calm, and hair-free for weeks.",
    serviceHref: "/services/threading-waxing",
    serviceLabel: "Threading & Waxing",
    objectPosition: "top",
  },
  {
    id: "ultrasonic-skin-care",
    title: "Advanced Ultrasonic Skin Therapy",
    category: "Facials & Aesthetics",
    src: "/images/work/ultrasonic-skin-treatment.jpg",
    alt: "Close-up of ultrasonic aesthetic wand gliding gently over client cheek",
    description:
      "Non-invasive ultrasonic therapy to refine texture, enhance product absorption, and illuminate dull skin.",
    serviceHref: "/services/microdermabrasion-hydrafacial",
    serviceLabel: "Hydra Facial",
    objectPosition: "top",
  },
];

export default function WorkGallery() {
  const [activeCategory, setActiveCategory] =
    useState<WorkCategory>("All Work");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === "All Work"
      ? workItems
      : workItems.filter((item) => item.category === activeCategory);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activeItem =
    selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;

  return (
    <>
      {/* Trust Highlights Bar */}
      <section className="bg-white border-b border-slate-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#f8f9fc] border border-slate-200">
              <Camera className="w-5 h-5 text-[#d81b60] shrink-0" />
              <div>
                <p className="text-xs font-bold text-[#1a237e]">
                  Authentic Salon Work
                </p>
                <p className="text-[11px] text-slate-500">
                  Real Treatments &amp; Results
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#f8f9fc] border border-slate-200">
              <Award className="w-5 h-5 text-[#1a237e] shrink-0" />
              <div>
                <p className="text-xs font-bold text-[#1a237e]">
                  Certified Specialists
                </p>
                <p className="text-[11px] text-slate-500">
                  VTCT &amp; ITEC Qualified
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#f8f9fc] border border-slate-200">
              <ShieldCheck className="w-5 h-5 text-[#d81b60] shrink-0" />
              <div>
                <p className="text-xs font-bold text-[#1a237e]">
                  Clinical Hygiene
                </p>
                <p className="text-[11px] text-slate-500">
                  Sterilised Protocols Always
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#f8f9fc] border border-slate-200">
              <CheckCircle2 className="w-5 h-5 text-[#1a237e] shrink-0" />
              <div>
                <p className="text-xs font-bold text-[#1a237e]">
                  5.0 Google Rated
                </p>
                <p className="text-[11px] text-slate-500">
                  Trusted Across Ilford
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Portfolio Showcase */}
      <section className="py-14 sm:py-20 bg-[#f8f9fc] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Header + Filter Controls */}
          <div className="flex flex-col items-center text-center space-y-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#fdf2f6] border border-[#f8bbd0] text-xs font-bold text-[#d81b60] uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Inside Fami Salon</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1a237e] tracking-tight">
                Craftsmanship, Care &amp; Clinical Precision
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Explore real moments from our treatment rooms and styling chairs
                — from luxury bridal make-up and intricate organic mehndi to
                advanced LED facials, laser care, and PRP therapy.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {categories.map((category) => {
                const count =
                  category === "All Work"
                    ? workItems.length
                    : workItems.filter((i) => i.category === category).length;
                const isActive = activeCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setActiveCategory(category);
                      setSelectedIndex(null);
                    }}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                      isActive
                        ? "bg-[#1a237e] text-white border-[#1a237e] shadow-sm"
                        : "bg-white text-slate-700 border-slate-200 hover:border-[#1a237e]/40 hover:text-[#1a237e]"
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                        isActive
                          ? "bg-[#d81b60] text-white"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredItems.map((item, idx) => (
              <article
                key={item.id}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:border-[#1a237e]/30 transition-all duration-300 flex flex-col"
              >
                {/* Image Trigger */}
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`View ${item.title} full photo`}
                  className="relative aspect-[3/2] w-full overflow-hidden bg-white cursor-pointer text-left"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={`${
                      item.contain ? "object-contain p-2" : "object-cover"
                    } ${
                      item.objectPosition === "center"
                        ? "object-center"
                        : "object-top"
                    } group-hover:scale-105 transition-transform duration-500`}
                  />

                  {/* Subtle top category pill */}
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#0d1242]/85 backdrop-blur-xs text-white text-[11px] font-semibold border border-white/15">
                    {item.category}
                  </span>

                  {/* Hover zoom indicator */}
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-[#1a237e] text-[11px] font-bold shadow-md opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <ZoomIn className="w-3.5 h-3.5 text-[#d81b60]" />
                    <span>Enlarge</span>
                  </span>
                </button>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-[#1a237e] leading-snug group-hover:text-[#d81b60] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      href={item.serviceHref}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#1a237e] hover:text-[#d81b60] transition-colors"
                    >
                      <span>Explore {item.serviceLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href="/contact"
                      className="text-[11px] font-semibold text-[#d81b60] hover:underline"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Instagram Social Highlight Strip */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4 text-left">
              <div className="w-12 h-12 rounded-2xl bg-[#fdf2f6] border border-[#f8bbd0] text-[#d81b60] flex items-center justify-center shrink-0">
                <InstagramIcon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-[#1a237e]">
                  See More Transformations on Instagram
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  Follow{" "}
                  <span className="font-semibold text-[#d81b60]">
                    @famihairandbeautysalon
                  </span>{" "}
                  for daily bridal makeovers, skincare reels, and henna designs.
                </p>
              </div>
            </div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#d81b60] hover:bg-[#ad1457] text-white text-xs sm:text-sm font-semibold transition-colors shadow-sm cursor-pointer"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>Follow @famihairandbeautysalon</span>
            </a>
          </div>
        </div>
      </section>

      {/* Interactive Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-4xl bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close photo viewer"
              className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-slate-900/80 hover:bg-[#d81b60] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Image Stage */}
            <div className="relative aspect-[3/2] w-full bg-slate-950">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className={
                  activeItem.contain
                    ? "object-contain bg-white"
                    : "object-contain"
                }
                priority
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/75 hover:bg-[#1a237e] text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/75 hover:bg-[#1a237e] text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption Footer */}
            <div className="p-5 sm:p-6 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-200">
              <div className="space-y-1">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#fdf2f6] text-[#d81b60] text-[11px] font-bold uppercase tracking-wider border border-[#f8bbd0]">
                  {activeItem.category}
                </span>
                <h3 className="font-heading text-xl font-bold text-[#1a237e]">
                  {activeItem.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-xl">
                  {activeItem.description}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <Link
                  href={activeItem.serviceHref}
                  className="px-4 py-2.5 rounded-lg border border-slate-200 hover:border-[#1a237e] text-xs font-semibold text-[#1a237e] transition-colors"
                >
                  View Service
                </Link>
                <Link
                  href="/contact"
                  className="px-5 py-2.5 rounded-lg bg-[#d81b60] hover:bg-[#ad1457] text-white text-xs font-semibold transition-colors"
                >
                  Book Treatment
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
