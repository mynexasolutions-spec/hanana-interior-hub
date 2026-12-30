import { Mail, MapPin, Phone, User } from "lucide-react";
import { site } from "@/lib/site";

export default function ContactDetails() {
  return (
    <address className="details">
      <p>
        <User size={18} aria-hidden="true" /> {site.contactPerson}
      </p>
      <a href={`tel:${site.phone}`}>
        <Phone size={18} aria-hidden="true" /> {site.phoneDisplay}
      </a>
      <a href={`mailto:${site.email}`}>
        <Mail size={18} aria-hidden="true" /> {site.email}
      </a>
      <p>
        <MapPin size={18} aria-hidden="true" />
        <span>
          {site.address[0]}
          <br />
          {site.address[1]}
        </span>
      </p>
    </address>
  );
}
