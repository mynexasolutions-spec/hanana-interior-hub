import { MapPin, MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/site";
import ContactDetails from "./ContactDetails";
import { InlineQuoteForm } from "./QuoteForm";
import Reveal from "./Reveal";

const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.join(" "))}`;

/** Contact details beside the enquiry form. Used on the home and Contact pages. */
export default function ContactSection({ className = "" }: { className?: string }) {
  return (
    <section className={`section ${className}`} id="contact">
      <div className="wrap contact">
        <Reveal from="left">
          <h2>Talk to us</h2>
          <ContactDetails />
          <div className="contact-actions">
            <a className="btn btn-green" href={`tel:${site.phone}`}>
              <Phone size={18} /> Call Now
            </a>
            <a className="btn btn-line" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener">
              <MessageCircle size={18} /> WhatsApp
            </a>
            <a className="btn btn-line" href={directions} target="_blank" rel="noopener">
              <MapPin size={18} /> Get Directions
            </a>
          </div>
        </Reveal>
        <Reveal className="panel" delay={100}>
          <h2>Get a Free Quote</h2>
          <p>Your details open in WhatsApp, ready to send to us.</p>
          <InlineQuoteForm />
        </Reveal>
      </div>
    </section>
  );
}
