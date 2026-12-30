import {
  ArrowRight, Box, Building2, Check, Factory, Handshake, HardHat, Layers, MessageSquareMore, Monitor, Store, Truck, Wrench,
} from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import ctaImg from "@images/cta.jpg";
import QuoteButton from "./QuoteButton";
import Reveal from "./Reveal";

/** Sections used on more than one page. */

const features = [
  { icon: Box, label: "Custom & Modular Designs" },
  { icon: Factory, label: "In-House Manufacturing" },
  { icon: Layers, label: "Premium Materials (MDF & Plywood)" },
  { icon: Truck, label: "On-Time Delivery" },
  { icon: Handshake, label: "B2B & OEM Support" },
];

const partners = [
  { icon: HardHat, label: "Interior Designers" },
  { icon: Building2, label: "Builders & Developers" },
  { icon: Store, label: "Furniture Dealers" },
  { icon: Layers, label: "Interior Companies" },
];

const steps = [
  { icon: MessageSquareMore, title: "Discuss", sub: "Your Requirement" },
  { icon: Monitor, title: "Design &", sub: "Finalise" },
  { icon: Factory, title: "Manufacturing", sub: "(at Our Factory)" },
  { icon: Wrench, title: "Installation", sub: "& Finishing" },
  { icon: Check, title: "Project", sub: "Handover" },
];

const line = { strokeWidth: 1.5, "aria-hidden": true } as const;

type PageHeroProps = { title: string; lead: string; image: StaticImageData; children?: ReactNode };

export function PageHero({ title, lead, image, children }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="page-hero-img">
        <Image src={image} alt="" fill preload placeholder="blur" sizes="(max-width: 860px) 100vw, 58vw" />
      </div>
      <div className="wrap">
        <h1>{title}</h1>
        <p>{lead}</p>
        {children}
      </div>
    </section>
  );
}

/** `overlap` pulls the bar up over the hero above it. */
export function Features({ overlap = true }: { overlap?: boolean }) {
  return (
    <div className="wrap">
      <Reveal className={overlap ? "features" : "features is-static"}>
        <ul>
          {features.map(({ icon: Icon, label }) => (
            <li key={label}>
              <Icon size={38} {...line} />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}

export function Partners({ children }: { children?: ReactNode }) {
  return (
    <section className="partners">
      <div className="wrap partners-in">
        <Reveal from="left">
          <h2>Partner With Us</h2>
          <p>
            We collaborate with interior designers, builders, furniture dealers and interior companies for high-quality,
            scalable manufacturing.
          </p>
          {children}
        </Reveal>
        <Reveal delay={120}>
          <ul>
            {partners.map(({ icon: Icon, label }) => (
              <li key={label}>
                <Icon size={42} {...line} />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="section process">
      <div className="wrap">
        <Reveal className="head">
          <h2 className="ruled">Our Process</h2>
          <p>A simple, transparent and hassle-free experience.</p>
        </Reveal>
        <Reveal className="steps-box">
          <ol className="steps">
            {steps.map(({ icon: Icon, title, sub }, i) => (
              <li key={title}>
                <span className="step-dot">
                  <Icon size={32} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span>
                  {i + 1}. {title}
                  <br />
                  {sub}
                </span>
                {i < steps.length - 1 && <ArrowRight className="step-arrow" size={28} {...line} />}
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

export function Cta() {
  return (
    <section className="cta">
      <div className="cta-img">
        <Image src={ctaImg} alt="" fill placeholder="blur" sizes="(max-width: 860px) 100vw, 50vw" />
      </div>
      <div className="wrap cta-in">
        <Reveal from="left">
          <h2>Let’s Build Your Next Project Together</h2>
          <p className="cta-tags">
            <span>Home Interiors</span>
            <span>Custom Furniture</span>
            <span>OEM &amp; Bulk Manufacturing</span>
          </p>
        </Reveal>
        <QuoteButton className="btn btn-cream">
          Get a Quote Today <ArrowRight size={18} />
        </QuoteButton>
      </div>
    </section>
  );
}
