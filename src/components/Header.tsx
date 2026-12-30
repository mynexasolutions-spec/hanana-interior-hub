"use client";

import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";
import Logo from "./Logo";
import QuoteButton from "./QuoteButton";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="wrap header-in">
        <Link href="/" aria-label="Hanana Interior Hub, home" onClick={close}>
          <Logo />
        </Link>
        <nav id="main-nav" className={open ? "nav is-open" : "nav"} aria-label="Main">
          <ul>
            {nav.map((item) => (
              <li key={item.label}>
                <Link href={item.href} aria-current={item.href === pathname ? "page" : undefined} onClick={close}>
                  {item.label}
                  {item.children && <ChevronDown size={15} aria-hidden="true" />}
                </Link>
                {item.children && (
                  <ul className="sub">
                    {item.children.labels.map((label) => (
                      <li key={label}>
                        <Link href={item.children!.href} onClick={close}>
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <QuoteButton className="btn btn-green header-cta" onOpen={close}>
          Get a Quote <ArrowRight size={17} />
        </QuoteButton>
        <button
          type="button"
          className="icon-btn menu-btn"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}
