import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
import { PageHero } from "@/components/sections";
import { site } from "@/lib/site";
import heroImg from "@images/hero.jpg";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Call, WhatsApp or visit ${site.name} in Hyderabad for a free interior or furniture quote.`,
};

export default function Contact() {
  return (
    <>
      <PageHero title="Contact Us" lead="Tell us about your home, office or bulk order, and we will help you plan it." image={heroImg} />
      <ContactSection />
    </>
  );
}
