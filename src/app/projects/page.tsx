import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import { Cta, PageHero } from "@/components/sections";
import heroImg from "@images/g-bedroom-1.jpg";

export const metadata: Metadata = {
  title: "Projects & Gallery",
  description: "Kitchens, wardrobes, TV units, pooja units, home interiors and office furniture by Hanana Interior Hub.",
};

export default function Projects() {
  return (
    <>
      <PageHero
        title="Our Projects & Gallery"
        lead="Browse by category, and open any photo to see it larger."
        image={heroImg}
      />
      <section className="section wrap projects">
        <Gallery />
      </section>
      <Cta />
    </>
  );
}
