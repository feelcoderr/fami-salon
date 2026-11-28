import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import WorkGallery from "@/components/WorkGallery";
import CTABanner from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Our Work | Fami Hair & Beauty Salon",
  description:
    "Explore real treatment sessions and beauty artistry at Fami Hair & Beauty Salon in Ilford — including bridal make-up, Hydra Facials, LED therapy, organic henna, laser hair removal, waxing, and PRP.",
};

export default function OurWorkPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <PageHero
          title="Our Work & Salon Portfolio"
          subtitle="A look inside our Ilford studio — real treatments, bespoke beauty artistry, and clinical skin care delivered by our qualified specialists."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Work" }]}
        />
        <WorkGallery />
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}
