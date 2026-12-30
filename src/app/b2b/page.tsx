import { ArrowRight, Boxes, Settings, Tag, Users } from "lucide-react";
import type { Metadata } from "next";
import QuoteButton from "@/components/QuoteButton";
import Reveal from "@/components/Reveal";
import { Cta, PageHero, Partners, Process } from "@/components/sections";
import factoryImg from "@images/manufacturing.jpg";

export const metadata: Metadata = {
  title: "B2B & Partnerships",
  description: "OEM, white-label and bulk furniture manufacturing for interior brands, designers, builders and dealers.",
};

const offers = [
  { icon: Settings, title: "OEM Manufacturing", text: "Share your drawings and specifications, and our factory makes the furniture to match them." },
  { icon: Tag, title: "White-Label Furniture", text: "Furniture made by us without our branding, ready for you to sell under your own name." },
  { icon: Boxes, title: "Bulk Furniture Orders", text: "Kitchens, wardrobes, office furniture and more, made in quantity for residential and commercial projects." },
  { icon: Users, title: "Manufacturing Partnerships", text: "A regular working arrangement: you look after your clients, we look after production." },
];

export default function B2B() {
  return (
    <>
      <PageHero
        title="B2B & Partnerships"
        lead="Reliable manufacturing partner for interior brands, designers, builders and businesses."
        image={factoryImg}
      >
        <QuoteButton className="btn btn-cream" service="Manufacturing Partnerships">
          Become a Partner <ArrowRight size={18} />
        </QuoteButton>
      </PageHero>

      <section className="section wrap" id="services">
        <Reveal className="head">
          <h2 className="ruled">What We Do for Businesses</h2>
          <p>Choose the way of working that suits your business.</p>
        </Reveal>
        <div className="services">
          {offers.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={(i % 2) * 90}>
              <article className="service">
                <Icon size={42} strokeWidth={1.5} aria-hidden="true" />
                <h3>{title}</h3>
                <QuoteButton className="btn btn-green" service={title}>
                  Contact Us
                </QuoteButton>
                <p>{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <Partners />
      <Process />
      <Cta />
    </>
  );
}
