import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import Pillars from "@/components/sections/Pillars";
import FeaturedPackages from "@/components/sections/FeaturedPackages";
import Differentials from "@/components/sections/Differentials";
import SevenChurchesCTA from "@/components/sections/SevenChurchesCTA";
import EducacaoCTA from "@/components/sections/EducacaoCTA";
import Testimonials from "@/components/sections/Testimonials";
import ContactSection from "@/components/sections/ContactSection";
import FaqSection from "@/components/sections/FaqSection";
import { getActivePackages } from "@/data/packages";

export const metadata: Metadata = {
  title: "Carmel Tour — Experiências Bíblicas Premium",
};

export default async function HomePage() {
  const routes = (await getActivePackages()).map((p) => ({
    slug: p.slug,
    title: p.title,
  }));
  return (
    <>
      <Hero />
      <Pillars />
      <FeaturedPackages />
      <Differentials />
      <SevenChurchesCTA />
      <EducacaoCTA />
      <Testimonials />
      <ContactSection routes={routes} />
      <FaqSection />
    </>
  );
}
