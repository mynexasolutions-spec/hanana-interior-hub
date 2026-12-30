import {
  Armchair, ArrowRight, Boxes, CircleCheck, CirclePlay, CookingPot, Flower, Flower2, Footprints, Monitor, Pencil,
  Settings, Tag, Tv, Users, Wardrobe, Wrench,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ContactSection from "@/components/ContactSection";
import Faq from "@/components/Faq";
import Gallery from "@/components/Gallery";
import QuoteButton from "@/components/QuoteButton";
import Reveal from "@/components/Reveal";
import { Cta, Features, Partners, Process } from "@/components/sections";
import Testimonials from "@/components/Testimonials";
import cncImg from "@images/cnc.jpg";
import completeHomeImg from "@images/complete-home.jpg";
import customImg from "@images/custom-furniture.jpg";
import heroImg from "@images/hero.jpg";
import kitchenImg from "@images/kitchen.jpg";
import manufacturingImg from "@images/manufacturing.jpg";
import officeImg from "@images/office.jpg";
import poojaImg from "@images/pooja.jpg";
import shoeImg from "@images/shoe-rack.jpg";
import tvImg from "@images/tv-unit.jpg";
import wardrobeImg from "@images/wardrobe.jpg";

const offerings = [
  { icon: CookingPot, label: "Modular Kitchens", image: kitchenImg, alt: "Green modular kitchen with built-in oven" },
  { icon: Wardrobe, label: "Wardrobes", image: wardrobeImg, alt: "Walk-in wooden wardrobe with strip lighting" },
  { icon: Tv, label: "TV Units", image: tvImg, alt: "TV on a slatted wood wall" },
  { icon: Flower2, label: "Pooja Units", image: poojaImg, alt: "Carved wooden pooja mandir with Ganesha idol" },
  { icon: Footprints, label: "Shoe Racks", image: shoeImg, alt: "Lit shoe shelves with glass doors" },
  { icon: Armchair, label: "Custom Furniture", note: "(MDF & Plywood)", image: customImg, alt: "Built-in study desk with shelves and cabinets" },
  { icon: Flower, label: "CNC Designs", image: cncImg, alt: "CNC-cut decorative lattice panel" },
  { icon: Monitor, label: "Office Furniture", image: officeImg, alt: "Office with shared desk and wood ceiling" },
];

const stages = [
  { icon: Pencil, label: "Design" },
  { icon: Settings, label: "Manufacture" },
  { icon: Wrench, label: "Install" },
  { icon: CircleCheck, label: "Hand Over" },
];

const b2b = [
  { icon: Settings, label: "OEM Manufacturing", service: "OEM Manufacturing" },
  { icon: Tag, label: "White-Label Furniture Manufacturing", service: "White-Label Furniture" },
  { icon: Boxes, label: "Bulk Furniture Orders", service: "Bulk Furniture Orders" },
  { icon: Users, label: "Manufacturing Partnerships", service: "Manufacturing Partnerships" },
];

const line = { strokeWidth: 1.5, "aria-hidden": true } as const;

export default function Home() {
  return (
    <>
      <section className="hero" id="home">
        <div className="hero-img">
          <Image src={heroImg} alt="Bright living room with a wall-mounted TV and wooden cabinet" fill preload placeholder="blur" sizes="(max-width: 860px) 100vw, 68vw" />
        </div>
        <div className="wrap hero-copy">
          <p className="hero-tags">
            <span>Home Interiors</span>
            <span>Custom Furniture</span>
            <span>Factory Manufacturing</span>
          </p>
          <h1>
            Modular Interiors&nbsp;&amp; Custom Furniture for <em>Modern Homes &amp; Businesses</em>
          </h1>
          <p className="hero-lead">
            From modular kitchens to complete home interiors and large-scale furniture manufacturing — we design, build
            and deliver high-quality, custom solutions.
          </p>
          <div className="hero-actions">
            <QuoteButton className="btn btn-green">
              Get a Free Consultation <ArrowRight size={18} />
            </QuoteButton>
            <Link className="btn btn-line" href="/projects">
              <CirclePlay size={20} /> View Our Work
            </Link>
          </div>
        </div>
      </section>

      <Features />

      <section className="section wrap" id="interiors">
        <Reveal className="head">
          <p className="eyebrow ruled">Our Core Offerings</p>
          <h2>Home Interiors &amp; Furniture Solutions</h2>
          <p>Functional, stylish and long-lasting interiors for homes, offices and business projects.</p>
        </Reveal>
        <div className="offers">
          {offerings.map(({ icon: Icon, label, note, image, alt }, i) => (
            <Reveal key={label} delay={(i % 4) * 90}>
              <QuoteButton className="offer" service={label}>
                <span className="offer-img">
                  <Image src={image} alt={alt} fill placeholder="blur" sizes="(max-width: 600px) 100vw, (max-width: 1120px) 50vw, 310px" />
                </span>
                <span className="offer-bar">
                  <Icon size={32} {...line} />
                  <span>
                    <b>{label}</b>
                    {note && <small>{note}</small>}
                  </span>
                  <span className="offer-cta">Contact Us</span>
                </span>
              </QuoteButton>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="complete">
        <div className="complete-img">
          <Image src={completeHomeImg} alt="Living room with wood-panelled wall, beige sofa and plants" fill placeholder="blur" sizes="(max-width: 860px) 100vw, 66vw" />
        </div>
        <div className="wrap">
          <Reveal className="complete-copy" from="left">
            <h2>Complete Home Interiors</h2>
            <p>End-to-end interior solutions — from design to manufacturing and installation.</p>
            <ul className="stages">
              {stages.map(({ icon: Icon, label }) => (
                <li key={label}>
                  <Icon size={30} {...line} />
                  {label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section wrap mfg" id="manufacturing">
        <Reveal className="mfg-img" from="left">
          <Image src={manufacturingImg} alt="Workshop team beside a CNC router cutting wood" fill placeholder="blur" sizes="(max-width: 980px) 100vw, 520px" />
        </Reveal>
        <div>
          <Reveal>
            <h2>Manufacturing &amp; B2B Solutions</h2>
            <p>Reliable manufacturing partner for interior brands, designers, builders and businesses.</p>
          </Reveal>
          <div className="b2b">
            {b2b.map(({ icon: Icon, label, service }, i) => (
              <Reveal key={label} delay={i * 90}>
                <QuoteButton className="b2b-card" service={service}>
                  <Icon size={40} {...line} />
                  {label}
                </QuoteButton>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Partners>
        <Link className="btn btn-cream" href="/b2b">
          Explore B2B <ArrowRight size={18} />
        </Link>
      </Partners>

      <Process />

      <section className="section wrap projects" id="projects">
        <Reveal className="head">
          <h2 className="ruled">Our Projects &amp; Gallery</h2>
        </Reveal>
        <Gallery preview />
      </section>

      <section className="section clients">
        <div className="wrap">
          <Reveal className="head">
            <h2 className="ruled">What Our Clients Say</h2>
          </Reveal>
          <Reveal>
            <Testimonials />
          </Reveal>
        </div>
      </section>

      <Faq />

      <ContactSection className="is-tinted" />

      <Cta />
    </>
  );
}
