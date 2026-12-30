import type { Metadata, Viewport } from "next";
import { Figtree, Source_Serif_4 } from "next/font/google";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import QuoteDialog from "@/components/QuoteDialog";
import "./globals.css";

const sans = Figtree({ subsets: ["latin"], variable: "--font-sans" });
const serif = Source_Serif_4({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-serif" });

export const metadata: Metadata = {
  title: {
    default: "Hanana Interior Hub | Modular Interiors & Custom Furniture, Hyderabad",
    template: "%s | Hanana Interior Hub",
  },
  description:
    "Modular kitchens, wardrobes, TV units, pooja units and complete home interiors, plus OEM and bulk furniture manufacturing in Hyderabad.",
};

export const viewport: Viewport = { themeColor: "#f8f3ed" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`} data-scroll-behavior="smooth">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <QuoteDialog />
      </body>
    </html>
  );
}
