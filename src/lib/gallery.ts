import type { StaticImageData } from "next/image";
import bedroom1 from "@images/g-bedroom-1.jpg";
import bedroom2 from "@images/g-bedroom-2.jpg";
import bedroom3 from "@images/g-bedroom-3.jpg";
import bedroom4 from "@images/g-bedroom-4.jpg";
import cnc1 from "@images/g-cnc-1.jpg";
import interior1 from "@images/g-interior-1.jpg";
import interior2 from "@images/g-interior-2.jpg";
import interior3 from "@images/g-interior-3.jpg";
import kitchen1 from "@images/g-kitchen-1.jpg";
import kitchen2 from "@images/g-kitchen-2.jpg";
import kitchen3 from "@images/g-kitchen-3.jpg";
import kitchen4 from "@images/g-kitchen-4.jpg";
import kitchen5 from "@images/g-kitchen-5.jpg";
import kitchen6 from "@images/g-kitchen-6.jpg";
import kitchen7 from "@images/g-kitchen-7.jpg";
import kitchen8 from "@images/g-kitchen-8.jpg";
import kitchen9 from "@images/g-kitchen-9.jpg";
import kitchen10 from "@images/g-kitchen-10.jpg";
import living1 from "@images/g-living-1.jpg";
import living2 from "@images/g-living-2.jpg";
import living3 from "@images/g-living-3.jpg";
import living4 from "@images/g-living-4.jpg";
import office1 from "@images/g-office-1.jpg";
import office2 from "@images/g-office-2.jpg";
import office3 from "@images/g-office-3.jpg";
import pooja1 from "@images/g-pooja-1.jpg";
import pooja2 from "@images/g-pooja-2.jpg";
import tv1 from "@images/g-tv-1.jpg";
import tv2 from "@images/g-tv-2.jpg";
import tv3 from "@images/g-tv-3.jpg";
import wardrobe1 from "@images/g-wardrobe-1.jpg";
import wardrobe2 from "@images/g-wardrobe-2.jpg";
import wardrobe3 from "@images/g-wardrobe-3.jpg";
import wardrobe4 from "@images/g-wardrobe-4.jpg";
import wardrobe5 from "@images/g-wardrobe-5.jpg";
import wardrobe6 from "@images/g-wardrobe-6.jpg";
import wardrobe7 from "@images/g-wardrobe-7.jpg";
import wardrobe8 from "@images/g-wardrobe-8.jpg";
import wardrobe9 from "@images/g-wardrobe-9.jpg";

export const categories = ["All", "Home Interiors", "Kitchens", "Wardrobes", "TV Units", "Pooja Units", "Office"] as const;
export type Category = (typeof categories)[number];

export type Project =
  | { title: string; category: Exclude<Category, "All">; image: StaticImageData; video?: never; t?: never }
  | { title: string; category: Exclude<Category, "All">; video: string; t?: number; image?: never };

/** The home page shows the first seven; the Projects page shows all of them. */
export const projects: Project[] = [
  { title: "Sage modular kitchen", category: "Kitchens", image: kitchen1 },
  { title: "Bedroom with panelled wall", category: "Home Interiors", image: bedroom1 },
  { title: "Sliding wardrobe with vanity", category: "Wardrobes", image: wardrobe1 },
  { title: "Backlit TV unit", category: "TV Units", image: tv1 },
  { title: "Wall-mounted pooja niche", category: "Pooja Units", image: pooja1 },
  { title: "Office workstations", category: "Office", image: office1 },
  { title: "Carved wood panel", category: "Home Interiors", image: cnc1 },
  { title: "Living room", category: "Home Interiors", image: living1 },
  { title: "Classic grey kitchen", category: "Kitchens", image: kitchen2 },
  { title: "Glass-front wardrobe", category: "Wardrobes", image: wardrobe2 },
  { title: "White wall-to-wall TV unit", category: "TV Units", image: tv2 },
  { title: "Wooden pooja mandir", category: "Pooja Units", image: pooja2 },
  { title: "Cabin desk with lit shelving", category: "Office", image: office2 },
  { title: "Bedroom with arched niche", category: "Home Interiors", image: bedroom2 },
  { title: "Navy & walnut sliding wardrobe with vanity", category: "Wardrobes", image: wardrobe3 },
  { title: "Glossy sliding wardrobe with backlit vanity", category: "Wardrobes", image: wardrobe4 },
  { title: "Mint & cream glossy hinged wardrobe", category: "Wardrobes", image: wardrobe5 },
  { title: "Bedroom with wardrobe, vanity & TV panel", category: "Home Interiors", image: bedroom3 },
  { title: "Beige modular kitchen with CNC partition", category: "Kitchens", image: kitchen3 },
  { title: "Aqua blue & glass sliding wardrobe", category: "Wardrobes", image: wardrobe6 },
  { title: "Powder blue sliding wardrobe with loft", category: "Wardrobes", image: wardrobe7 },
  { title: "Study desk with glass backsplash & cabinets", category: "Office", image: office3 },
  { title: "Modular kitchen carcass installation", category: "Kitchens", image: kitchen4 },
  { title: "Modular kitchen with lotus CNC partition", category: "Kitchens", image: kitchen5 },
  { title: "On-site acrylic interior installation", category: "Home Interiors", image: interior1 },
  { title: "Arched mirror console & fluted glass divider", category: "Home Interiors", image: living2 },
  { title: "Utility & kitchen base cabinet fixing", category: "Kitchens", image: kitchen6 },
  { title: "Slatted room partition & marble TV wall", category: "Home Interiors", image: interior2 },
  { title: "Arched grid mirror with drawer console", category: "Home Interiors", image: living3 },
  { title: "Sage & wood modular kitchen installation", category: "Kitchens", image: kitchen7 },
  { title: "Colour-block sliding wardrobe & glass corner", category: "Wardrobes", image: wardrobe8 },
  { title: "Taupe vanity unit with pebble mirror", category: "Home Interiors", image: interior3 },
  { title: "Teal & tinted-glass L-shaped kitchen", category: "Kitchens", image: kitchen8 },
  { title: "Sage & oak L-shaped kitchen with wicker baskets", category: "Kitchens", image: kitchen9 },
  { title: "Foyer with arched mirror, divider & wall moulding", category: "Home Interiors", image: living4 },
  { title: "Sky-blue floating TV console & panelled wall", category: "TV Units", image: tv3 },
  { title: "Teal modular kitchen with backlit glass units", category: "Kitchens", image: kitchen10 },
  { title: "Champagne & sky-blue sliding wardrobe", category: "Wardrobes", image: wardrobe9 },
  { title: "Sky-blue & white bedroom with sliding wardrobe", category: "Home Interiors", image: bedroom4 },
  { title: "Mint & cream wardrobe walkthrough", category: "Wardrobes", video: "/videos/v1.mp4" },
  { title: "Olive glossy modular kitchen tour", category: "Kitchens", video: "/videos/v2.mp4" },
  { title: "Custom oak & walnut office cabinetry tour", category: "Office", video: "/videos/v3.mp4" },
  { title: "Space-themed kids wardrobe walkthrough", category: "Wardrobes", video: "/videos/v4.mp4", t: 8 },
  { title: "Sage & wood kitchen with patterned backsplash", category: "Kitchens", video: "/videos/v5.mp4" },
  { title: "Slate-grey & white sliding wardrobe with window bench", category: "Wardrobes", video: "/videos/v6.mp4", t: 4 },
  { title: "New home interior handover walkthrough", category: "Home Interiors", video: "/videos/v7.mp4" },
  { title: "Sage modular kitchen with fluted peninsula", category: "Kitchens", video: "/videos/v8.mp4" },
  { title: "Galaxy-printed kids wardrobe closeup & pan", category: "Wardrobes", video: "/videos/v9.mp4", t: 4 },
  { title: "Complete luxury home interior walkthrough", category: "Home Interiors", video: "/videos/v10.mp4", t: 4 },
  { title: "Astronaut & planet acrylic kids wardrobe", category: "Wardrobes", video: "/videos/v11.mp4", t: 2 },
  { title: "Cosmic galaxy kids wardrobe tour", category: "Wardrobes", video: "/videos/v12.mp4", t: 4 },
  { title: "Glossy mauve modular kitchen & crockery unit", category: "Kitchens", video: "/videos/v13.mp4" },
  { title: "3D star handle detail on kids wardrobe", category: "Wardrobes", video: "/videos/v14.mp4" },
  { title: "Backlit marble TV wall & floating console", category: "TV Units", video: "/videos/v15.mp4", t: 2 },
  { title: "Apartment entrance, living & kitchen tour", category: "Home Interiors", video: "/videos/v16.mp4", t: 8 },
  { title: "Grey & oak sliding wardrobe finishing", category: "Wardrobes", video: "/videos/v17.mp4", t: 2 },
  { title: "Blue modular kitchen under-sink finishing", category: "Kitchens", video: "/videos/v18.mp4", t: 4 },
];
