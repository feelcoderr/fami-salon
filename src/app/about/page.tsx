import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import CTABanner from "@/components/CTABanner";
import {
  CheckCircle2,
  Award,
  Users,
  Heart,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  MapPin,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Fami Hair & Beauty Salon",
  description:
    "Learn about Fami Hair & Beauty Salon, our founder Farah Aziz (Fami), certified team, and dedication to personalized hair, makeup, bridal, and advanced aesthetic treatments.",
};

const salonValues = [
  {
    title: "Personalised Care",
    description:
      "We believe every client deserves bespoke attention. Treatments are tailored to your unique beauty goals, facial anatomy, and skin profile.",
    icon: Heart,
  },
  {
    title: "Certified Excellence",
    description:
      "Fully certified practitioners delivering treatments to the highest professional, hygienic, and client safety standards.",
    icon: Award,
  },
  {
    title: "Welcoming & Relaxing",
    description:
      "A serene and comfortable salon environment where you can unwind, refresh, and enjoy uninterrupted self-care and rejuvenation.",
    icon: Sparkles,
  },
  {
    title: "Transparent & Honest",
    description:
      "Clear consultation, upfront competitive pricing, and honest clinical recommendations for real, long-lasting aesthetic results.",
    icon: CheckCircle2,
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <PageHero
          title="About Fami Hair & Beauty Salon"
          subtitle="Discover our passion for empowering your confidence through personalized hair, beauty, and advanced aesthetic excellence."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        />

        {/* Section 1: Official Story & Studio Team Visuals */}
        <section className="py-16 sm:py-20 lg:py-24 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Left Column: Storefront + Studio Portrait Showcase */}
              <div className="lg:col-span-5 space-y-5">
                {/* 4:3 Landscape Storefront Feature */}
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-slate-100">
                  <Image
                    src="/images/about/fami-storefront.jpg"
                    alt="Fami Hair and Beauty Salon storefront at 79 Belgrave Rd, Ilford"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute bottom-0 inset-x-0 px-4 py-3 bg-[#0d1242]/90 backdrop-blur-xs text-white text-xs flex justify-between items-center border-t border-white/10">
                    <span className="font-medium flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-pink-300 shrink-0" />
                      <span>79 Belgrave Rd, Ilford</span>
                    </span>
                    <span className="text-[10px] text-pink-300 font-bold uppercase tracking-wider">
                      Official Salon Studio
                    </span>
                  </div>
                </div>

                {/* 2:3 Portrait Pair Matching Natural Proportions */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative aspect-[2/3] rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-[#efeae7]">
                    <Image
                      src="/images/about/fami-team-studio.jpg"
                      alt="Fami Hair and Beauty Salon certified specialist team in purple uniforms"
                      fill
                      sizes="(max-width: 1024px) 50vw, 20vw"
                      className="object-cover object-top"
                    />
                    <div className="absolute bottom-0 inset-x-0 px-3 py-2 bg-[#0d1242]/85 text-white text-[11px] font-medium text-center">
                      Certified Salon Team
                    </div>
                  </div>
                  <div className="relative aspect-[2/3] rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white">
                    <Image
                      src="/images/about/fami-specialist-portrait.jpg"
                      alt="Fami Hair and Beauty Salon lead clinical specialist"
                      fill
                      sizes="(max-width: 1024px) 50vw, 20vw"
                      className="object-cover object-top"
                    />
                    <div className="absolute bottom-0 inset-x-0 px-3 py-2 bg-[#0d1242]/85 text-white text-[11px] font-medium text-center">
                      Senior Specialist
                    </div>
                  </div>
                </div>

                {/* Trust Callout */}
                <div className="p-4 sm:p-5 rounded-2xl bg-[#f0f2fa] border border-[#c5cae9] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white border border-[#c5cae9] flex items-center justify-center shrink-0">
                      <Users className="w-5 h-5 text-[#1a237e]" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-sm leading-tight">
                        Dedicated Team of 8+
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5">
                        Hair, Beauty &amp; Aesthetics Experts
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-[#1a237e] text-white text-[11px] font-bold rounded-full shrink-0">
                    VTCT &amp; ITEC
                  </span>
                </div>
              </div>

              {/* Right Column: Full Official About Narrative */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fdf2f6] border border-[#f8bbd0] text-xs font-bold text-[#d81b60] uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Our Mission &amp; Philosophy</span>
                </div>

                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#1a237e] leading-tight">
                  Welcome to Fami Hair &amp; Beauty Salon
                </h2>

                <div className="space-y-4 text-slate-700 leading-relaxed text-sm sm:text-base">
                  <div className="p-5 rounded-2xl bg-[#fdf2f6] border border-[#f8bbd0]">
                    <p className="text-base sm:text-lg font-semibold text-slate-900 leading-relaxed">
                      At{" "}
                      <span className="text-[#1a237e] font-bold">
                        Fami Hair &amp; Beauty Salon
                      </span>
                      , we believe that beauty is more than just appearance
                      it&rsquo;s about confidence, self-care, and feeling your
                      very best.
                    </p>
                  </div>

                  <p>
                    We are passionate about providing professional{" "}
                    <strong className="text-slate-900">
                      hair, beauty, make-up, bridal make-up, henna artistry,
                      eyebrow services, hair removal, Hydra Facials,
                      rejuvenation, advanced aesthetic, and PRP treatments
                    </strong>{" "}
                    in a welcoming, relaxing, and comfortable environment. Our
                    aim is to help every client look and feel confident through
                    personalised treatments tailored to their individual needs,
                    preferences, and beauty goals.
                  </p>

                  <p>
                    From beautiful hairstyles and expert hair care to{" "}
                    <strong className="text-slate-900">
                      professional make-up and stunning bridal make-up
                    </strong>
                    , our talented team is dedicated to helping you look and
                    feel your best on every occasion, especially your special
                    day. We also offer{" "}
                    <strong className="text-slate-900">
                      expert henna artistry, professional eyebrow shaping and
                      styling, hair removal, rejuvenation treatments, advanced
                      aesthetic services, and PRP treatments
                    </strong>{" "}
                    to enhance your natural beauty.
                  </p>

                  <div className="p-5 rounded-xl bg-[#f0f2fa] border-l-4 border-[#1a237e] text-slate-900">
                    <p className="italic font-medium text-sm sm:text-base leading-relaxed text-[#0d1242]">
                      &ldquo;We believe every client deserves to feel valued,
                      listened to, and cared for. That&rsquo;s why we focus on
                      attention to detail, a personal approach, and creating an
                      experience that leaves you feeling refreshed, confident,
                      and radiant.&rdquo;
                    </p>
                  </div>

                  <p>
                    At Fami Hair &amp; Beauty Salon, your beauty journey is
                    important to us. Whether you&rsquo;re visiting for a fresh
                    new hairstyle, bridal make-up for your special day,
                    beautiful occasion make-up, intricate henna designs,
                    perfectly shaped eyebrows, smooth skin through hair removal,
                    or rejuvenating aesthetic treatments, we look forward to
                    welcoming you.
                  </p>

                  <p className="font-heading text-lg font-bold text-[#d81b60] italic pt-1">
                    Fami Hair &amp; Beauty Salon — Enhancing Your Beauty,
                    Inspiring Your Confidence.
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#1a237e] hover:bg-[#121858] text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer shadow-sm"
                  >
                    <span>Explore Our Treatments</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#fdf2f6] hover:bg-[#fce4ec] text-[#d81b60] text-xs sm:text-sm font-semibold rounded-lg border border-[#f8bbd0] transition-colors cursor-pointer"
                  >
                    <span>Book Your Visit</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Founder Spotlight Card */}
        <section className="py-16 sm:py-20 bg-[#f8f9fc] border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* 2:3 Portrait Frame Matching Natural Image Dimensions */}
                <div className="md:col-span-5 flex justify-center">
                  <div className="relative w-full max-w-[290px] aspect-[2/3] rounded-2xl overflow-hidden border-2 border-[#c5cae9] shadow-lg bg-[#efeae7]">
                    <Image
                      src="/images/about/fami-founder-spotlight.jpg"
                      alt="Farah Aziz (Fami) - Founder & Master Aesthetician with Fami Salon specialist"
                      fill
                      sizes="(max-width: 768px) 290px, 290px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                <div className="md:col-span-7 space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-3">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fdf2f6] text-[#d81b60] text-xs font-bold uppercase tracking-wider border border-[#f8bbd0]">
                        <Award className="w-3.5 h-3.5" />
                        <span>Founder &amp; Master Aesthetician</span>
                      </div>

                      <div>
                        <h3 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1a237e]">
                          Farah Aziz (Fami)
                        </h3>
                        <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">
                          25+ Years Industry Experience &bull; Ilford Salon Director
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 flex flex-col items-center p-2.5 rounded-2xl bg-[#f8f9fc] border border-[#c5cae9] shadow-xs">
                      <div className="relative w-20 h-20">
                        <Image
                          src="/images/about/fami-institute-logo.png"
                          alt="Fami Hair & Beauty Institute Logo"
                          fill
                          sizes="80px"
                          className="object-contain"
                          unoptimized
                        />
                      </div>
                      <span className="mt-1 text-[10px] font-bold text-[#1a237e] uppercase tracking-wider text-center">
                        Fami Institute
                      </span>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    With over 25 years of distinguished experience in beauty
                    therapy and clinical aesthetics, Farah Aziz founded Fami
                    Hair &amp; Beauty Salon with a singular mission: to blend
                    premium salon artistry with state-of-the-art non-surgical
                    aesthetics under one roof.
                  </p>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Farah Aziz personally oversees our advanced skincare,
                    BioRepeel, Hydra Facial protocols, and bespoke bridal hair
                    &amp; makeup artistry to ensure flawless standards and
                    radiant client satisfaction.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#f8f9fc] border border-slate-200 text-xs font-semibold text-slate-800">
                      <ShieldCheck className="w-4 h-4 text-[#1a237e] shrink-0" />
                      <span>VTCT &amp; ITEC Accredited Studio</span>
                    </div>
                    <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#f8f9fc] border border-slate-200 text-xs font-semibold text-slate-800">
                      <Sparkles className="w-4 h-4 text-[#d81b60] shrink-0" />
                      <span>Clinical Aesthetics &amp; Bridal</span>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center gap-4">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#1a237e] hover:bg-[#121858] text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer shadow-sm"
                    >
                      <span>Book Consultation With Farah Aziz</span>
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Core Values / Why We Are Different */}
        <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1a237e] tracking-tight">
                Our Core Values &amp; Client Promise
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Every appointment is crafted around safety, luxury comfort, and
                transformative results.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {salonValues.map((val) => {
                const Icon = val.icon;
                return (
                  <div
                    key={val.title}
                    className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-[#1a237e]/40 hover:shadow-md transition-all flex flex-col"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#f0f2fa] border border-[#c5cae9] flex items-center justify-center text-[#1a237e] mb-4">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-[#1a237e] mb-2">
                      {val.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">
                      {val.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 4: CTA Banner */}
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}
