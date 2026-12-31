import Link from "next/link";
import { nav, site } from "@/lib/site";
import BrandIcon, { type Brand } from "./BrandIcons";
import ContactDetails from "./ContactDetails";
import { FullLogo } from "./Logo";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <div className="footer-logo">
          <FullLogo />
        </div>
        <div>
          <h3>Contact Us</h3>
          <ContactDetails />
        </div>
        <div>
          <h3>Quick Links</h3>
          <ul className="links">
            {nav.map((n) => (
              <li key={n.label}>
                <Link href={n.href}>{n.label === "About" ? "About Us" : n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Follow Us</h3>
          <div className="socials">
            {(Object.entries(site.socials) as [Brand, string][]).map(([name, url]) =>
              url ? (
                <a key={name} href={url} target="_blank" rel="noopener" aria-label={name}>
                  <BrandIcon name={name} />
                </a>
              ) : (
                <span key={name}>
                  <BrandIcon name={name} />
                </span>
              ),
            )}
          </div>
        </div>
      </div>
      <p className="wrap copyright">
        © {new Date().getFullYear()} {site.name}
      </p>
    </footer>
  );
}
