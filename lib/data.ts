// lib/data.ts

export const site = {
  agentName: "Sarah Mitchell",
  brokerage: "Coastal & Co. Realty",
  tagline: "Luxury and coastal homes across San Diego County.",
  phone: "(555) 123-4567",
  phoneHref: "tel:+15551234567",
  email: "sarah@coastalandco.com",
  license: "DRE #01234567",
  serviceArea: "San Diego, CA",
  office: "1234 Harbor Blvd, Suite 200, San Diego, CA 92101",
  // Leave as "#" until you have a form endpoint (see Step 7)
  formEndpoint: "#",
  socials: {
    instagram: "#",
    facebook: "#",
    linkedin: "#",
  },
};

export const navLinks = [
  { label: "Listings", href: "#listings" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const heroStats = [
  { value: "120+", label: "Homes sold" },
  { value: "12", label: "Years experience" },
  { value: "$250M", label: "Volume closed" },
];

export type Listing = {
  id: number;
  address: string;
  neighborhood: string;
  price: string;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  tag?: string;
};

export const listings: Listing[] = [
  {
    id: 1,
    address: "412 Seabreeze Lane",
    neighborhood: "La Jolla",
    price: "$2,450,000",
    beds: 4,
    baths: 3,
    sqft: 3120,
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    tag: "New",
  },
  {
    id: 2,
    address: "88 Harborview Court",
    neighborhood: "Coronado",
    price: "$1,875,000",
    beds: 3,
    baths: 2,
    sqft: 2240,
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    tag: "Open House",
  },
  {
    id: 3,
    address: "1502 Canyon Ridge Rd",
    neighborhood: "Del Mar",
    price: "$3,100,000",
    beds: 5,
    baths: 4,
    sqft: 4180,
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    address: "27 Palm Terrace",
    neighborhood: "Encinitas",
    price: "$1,290,000",
    beds: 3,
    baths: 2,
    sqft: 1890,
    image:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 5,
    address: "640 Sunset Cliffs Blvd",
    neighborhood: "Point Loma",
    price: "$2,020,000",
    beds: 4,
    baths: 3,
    sqft: 2760,
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80",
    tag: "Price Improved",
  },
  {
    id: 6,
    address: "9 Vista del Mar",
    neighborhood: "Carlsbad",
    price: "$1,645,000",
    beds: 4,
    baths: 3,
    sqft: 2540,
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  },
];

export const testimonials = [
  {
    quote:
      "Sarah found us a home two weeks before it hit the market. We never would have gotten it without her.",
    name: "Daniel & Priya R.",
    detail: "Bought in La Jolla",
  },
  {
    quote:
      "She walked us through every step, answered texts at 9pm, and sold our place $60k over asking.",
    name: "Monica L.",
    detail: "Sold in Encinitas",
  },
  {
    quote:
      "We relocated from out of state and she handled everything remotely. Genuinely the easiest transaction we've had.",
    name: "The Okafor Family",
    detail: "Bought in Carlsbad",
  },
];

export const aboutHighlights = [
  "12 years licensed in California",
  "Top 2% of agents countywide",
  "Certified Luxury Home Specialist (CLHMS)",
  "Fluent in English and Spanish",
];