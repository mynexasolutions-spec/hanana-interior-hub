/** Business details and all page copy live here, so text can be changed in one place. */

export const site = {
  name: "Hanana Interior Hub",
  contactPerson: "Mr. Wajid Ali",
  phoneDisplay: "+91 89200 92351",
  phone: "+918920092351",
  whatsapp: "918920092351",
  email: "interiorshub5li@gmail.com",
  address: ["Alkapur Road, Neknampur City,", "Hyderabad 500089"],
  // Add the full profile URLs here; an empty one shows its icon without a link.
  socials: { instagram: "", youtube: "", linkedin: "", facebook: "" },
};

export type NavItem = { label: string; href: string; children?: { href: string; labels: string[] } };

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Home Interiors",
    href: "/#interiors",
    children: {
      href: "/#interiors",
      labels: ["Modular Kitchens", "Wardrobes", "TV Units", "Pooja Units", "Shoe Racks", "Custom Furniture"],
    },
  },
  {
    label: "Manufacturing",
    href: "/#manufacturing",
    children: {
      href: "/b2b#services",
      labels: ["OEM Manufacturing", "White-Label Furniture", "Bulk Furniture Orders", "Manufacturing Partnerships"],
    },
  },
  { label: "B2B & Partnerships", href: "/b2b" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const services = [
  "Complete Home Interiors",
  "Modular Kitchens",
  "Wardrobes",
  "TV Units",
  "Pooja Units",
  "Shoe Racks",
  "Custom Furniture",
  "CNC Designs",
  "Office Furniture",
  "OEM Manufacturing",
  "White-Label Furniture",
  "Bulk Furniture Orders",
  "Manufacturing Partnerships",
];

// SAMPLE REVIEWS: replace the names and quotes with real client reviews before the site goes live.
export const testimonials = [
  {
    name: "Arjun Mehta",
    role: "Homeowner",
    quote: "Excellent craftsmanship and a professional team. Our home interior was delivered exactly as we imagined.",
  },
  {
    name: "Neha Sharma",
    role: "Interior Designer",
    quote: "A reliable manufacturing partner for our projects. Great quality, timely delivery and flexibility.",
  },
  {
    name: "Rohit Verma",
    role: "Builder & Developer",
    quote: "We regularly work with Hanana Interior Hub for residential projects. Quality, finish and service are consistently top-notch.",
  },
  {
    name: "Priya Reddy",
    role: "Homeowner",
    quote: "Our modular kitchen and wardrobes fit the space perfectly. The team kept us informed at every step.",
  },
  {
    name: "Faisal Ahmed",
    role: "Furniture Dealer",
    quote: "Consistent finish across bulk orders and clear communication. It makes supplying our customers much easier.",
  },
  {
    name: "Sneha Iyer",
    role: "Office Owner",
    quote: "They designed and installed our office workstations neatly. The storage is practical and the finish looks great.",
  },
];

export const faqs = [
  {
    question: "What kind of interiors and furniture do you make?",
    answer:
      "Modular kitchens, wardrobes, TV units, pooja units, shoe racks, office furniture, CNC designs and other custom furniture. We also take up complete home interiors.",
  },
  {
    question: "Can I order just one item, such as a wardrobe or TV unit?",
    answer: "Yes. You can order a single piece or have your complete home done.",
  },
  {
    question: "Which materials do you use?",
    answer: "We work with MDF and plywood. We help you choose the right one for each item when we finalise the design.",
  },
  {
    question: "How does a project work, from start to finish?",
    answer:
      "First we discuss your requirement, then we finalise the design with you. After that we manufacture it in our factory, install and finish it at your place, and hand it over.",
  },
  {
    question: "How much will it cost, and how long will it take?",
    answer:
      "Both depend on the size, material and design. Share your details through the form or on WhatsApp, and we will give you a free quote and timeline for your project.",
  },
  {
    question: "Do you take bulk, OEM or white-label orders?",
    answer:
      "Yes. We manufacture for interior designers, builders, furniture dealers and interior companies. The B2B & Partnerships page has the details.",
  },
];
