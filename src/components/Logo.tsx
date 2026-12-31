import Image from "next/image";
import { site } from "@/lib/site";
import fullLogo from "@images/logo-full.png";
import mark from "@images/logo-mark.png";

/** Emblem with the name beside it, so the name stays readable at navbar size. */
export default function Logo() {
  return (
    <span className="logo">
      <Image src={mark} alt="" loading="eager" sizes="72px" />
      <span className="logo-text">
        <b>Hanana</b>
        <span>Interior Hub</span>
        <small>Factory &amp; Fixing</small>
      </span>
    </span>
  );
}

/** The complete logo as supplied, for places with enough room. */
export function FullLogo() {
  return <Image className="logo-full" src={fullLogo} alt={`${site.name}, Factory & Fixing`} sizes="200px" />;
}
