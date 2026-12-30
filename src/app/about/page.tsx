import { ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { Cta, Features, PageHero, Process } from "@/components/sections";
import completeHomeImg from "@images/complete-home.jpg";
import factoryImg from "@images/manufacturing.jpg";
import livingImg from "@images/g-living-1.jpg";

export const metadata: Metadata = {
  title: "About Us",
  description: "Hanana Interior Hub designs, manufactures and installs modular interiors and custom furniture in Hyderabad.",
};

const make = ["Modular kitchens", "Wardrobes", "TV units", "Pooja units", "Shoe racks", "Custom furniture", "CNC designs", "Office furniture"];

export default function About() {
  return (
    <>
      <PageHero
        title="About Hanana Interior Hub"
        lead="We design, build and install modular interiors and custom furniture for homes and businesses in Hyderabad."
        image={completeHomeImg}
      />

      <section className="section wrap split">
        <Reveal className="split-img" from="left">
          <Image src={livingImg} alt="Finished living room with sofa, TV wall and large windows" fill placeholder="blur" sizes="(max-width: 860px) 100vw, 600px" />
        </Reveal>
        <Reveal className="prose">
          <h2>One team, from first drawing to final fitting</h2>
          <p>
            We handle complete home interiors as well as single pieces. You discuss your requirement with us, we finalise the
            design together, and then our own factory makes it and our team installs it.
          </p>
          <ul className="checks">
            {make.map((m) => (
              <li key={m}>
                <Check size={18} aria-hidden="true" /> {m}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <Features overlap={false} />

      <section className="section wrap split">
        <Reveal className="prose">
          <h2>Made in our own factory</h2>
          <p>
            Our furniture is manufactured in-house in MDF and plywood, with CNC cutting for decorative panels. The same factory
            also produces for interior brands, designers, builders and furniture dealers.
          </p>
          <Link className="btn btn-green" href="/b2b">
            See B2B &amp; Partnerships <ArrowRight size={18} />
          </Link>
        </Reveal>
        <Reveal className="split-img" from="right">
          <Image src={factoryImg} alt="Workshop team beside a CNC router cutting wood" fill placeholder="blur" sizes="(max-width: 860px) 100vw, 600px" />
        </Reveal>
      </section>

      <Process />
      <Cta />
    </>
  );
}
