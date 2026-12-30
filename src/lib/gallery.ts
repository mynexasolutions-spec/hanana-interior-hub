import type { StaticImageData } from "next/image";
import bedroom1 from "@images/g-bedroom-1.jpg";
import bedroom2 from "@images/g-bedroom-2.jpg";
import cnc1 from "@images/g-cnc-1.jpg";
import kitchen1 from "@images/g-kitchen-1.jpg";
import kitchen2 from "@images/g-kitchen-2.jpg";
import living1 from "@images/g-living-1.jpg";
import office1 from "@images/g-office-1.jpg";
import office2 from "@images/g-office-2.jpg";
import pooja1 from "@images/g-pooja-1.jpg";
import pooja2 from "@images/g-pooja-2.jpg";
import tv1 from "@images/g-tv-1.jpg";
import tv2 from "@images/g-tv-2.jpg";
import wardrobe1 from "@images/g-wardrobe-1.jpg";
import wardrobe2 from "@images/g-wardrobe-2.jpg";

export const categories = ["All", "Home Interiors", "Kitchens", "Wardrobes", "TV Units", "Pooja Units", "Office"] as const;
export type Category = (typeof categories)[number];

export type Project = { title: string; category: Exclude<Category, "All">; image: StaticImageData };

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
];
